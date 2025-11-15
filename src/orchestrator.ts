/**
 * Swarm Orchestrator - Manages multiple AI agents working together
 */

import {
  SwarmOrchestrator,
  SwarmConfig,
  AgentConfig,
  SwarmTask,
  SandboxProvider,
  SandboxInstance,
  AgentResult,
} from './types.js';
import { E2BSandboxProvider } from './providers/e2b.js';
import { CloudflareSandboxProvider } from './providers/cloudflare.js';

export class AgentSwarmOrchestrator implements SwarmOrchestrator {
  private agents: Map<string, AgentConfig> = new Map();
  private tasks: Map<string, SwarmTask> = new Map();
  private provider: SandboxProvider;
  private config: SwarmConfig;
  private activeSandboxes: Map<string, SandboxInstance> = new Map();

  constructor(config: SwarmConfig) {
    this.config = config;

    // Initialize the appropriate provider
    if (config.sandbox.provider === 'e2b') {
      this.provider = new E2BSandboxProvider(config.sandbox.apiKey || process.env.E2B_API_KEY || '');
    } else if (config.sandbox.provider === 'cloudflare') {
      this.provider = new CloudflareSandboxProvider(
        config.sandbox.apiKey || process.env.CLOUDFLARE_API_TOKEN || '',
        process.env.CLOUDFLARE_ACCOUNT_ID || ''
      );
    } else {
      throw new Error(`Unsupported sandbox provider: ${config.sandbox.provider}`);
    }

    // Register agents
    config.agents.forEach((agent) => {
      this.agents.set(agent.id, agent);
    });
  }

  async initialize(): Promise<void> {
    await this.provider.initialize();
    console.log(`✓ Swarm orchestrator initialized with ${this.agents.size} agents`);
  }

  addAgent(config: AgentConfig): void {
    if (this.agents.has(config.id)) {
      throw new Error(`Agent with id ${config.id} already exists`);
    }
    this.agents.set(config.id, config);
    console.log(`✓ Added agent: ${config.name} (${config.id})`);
  }

  removeAgent(agentId: string): void {
    if (!this.agents.has(agentId)) {
      throw new Error(`Agent with id ${agentId} not found`);
    }
    this.agents.delete(agentId);
    console.log(`✓ Removed agent: ${agentId}`);
  }

  async submitTask(task: Omit<SwarmTask, 'id' | 'status' | 'createdAt'>): Promise<SwarmTask> {
    const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const swarmTask: SwarmTask = {
      id: taskId,
      description: task.description,
      assignedAgents: task.assignedAgents,
      status: 'pending',
      createdAt: new Date(),
    };

    this.tasks.set(taskId, swarmTask);

    // Execute task asynchronously
    this.executeTask(swarmTask).catch((error) => {
      console.error(`Task ${taskId} failed:`, error);
      swarmTask.status = 'failed';
      swarmTask.error = error instanceof Error ? error.message : String(error);
    });

    return swarmTask;
  }

  private async executeTask(task: SwarmTask): Promise<void> {
    console.log(`\n🚀 Starting task: ${task.description}`);
    console.log(`   Assigned agents: ${task.assignedAgents.join(', ')}`);

    task.status = 'running';

    try {
      const results: AgentResult[] = [];

      switch (this.config.orchestrationStrategy) {
        case 'sequential':
          results.push(...(await this.executeSequential(task)));
          break;
        case 'parallel':
          results.push(...(await this.executeParallel(task)));
          break;
        case 'hierarchical':
          results.push(...(await this.executeHierarchical(task)));
          break;
        default:
          throw new Error(`Unknown orchestration strategy: ${this.config.orchestrationStrategy}`);
      }

      task.result = results;
      task.status = 'completed';
      task.completedAt = new Date();

      console.log(`✅ Task completed: ${task.description}`);
      this.printTaskSummary(task, results);
    } catch (error) {
      task.status = 'failed';
      task.error = error instanceof Error ? error.message : String(error);
      console.error(`❌ Task failed: ${task.description}`, error);
    }
  }

  private async executeSequential(task: SwarmTask): Promise<AgentResult[]> {
    const results: AgentResult[] = [];
    let context = task.description;

    for (const agentId of task.assignedAgents) {
      const agent = this.agents.get(agentId);
      if (!agent) {
        console.warn(`Agent ${agentId} not found, skipping...`);
        continue;
      }

      console.log(`\n📝 Running agent: ${agent.name} (${agent.role})`);

      const sandbox = await this.provider.createSandbox(this.config.sandbox);
      this.activeSandboxes.set(sandbox.id, sandbox);

      const result = await sandbox.runAgent(agent, context);
      results.push(result);

      // Pass the output to the next agent as context
      if (result.success) {
        context = `Previous agent output:\n${result.output}\n\nContinue with: ${task.description}`;
      }

      await sandbox.destroy();
      this.activeSandboxes.delete(sandbox.id);
    }

    return results;
  }

  private async executeParallel(task: SwarmTask): Promise<AgentResult[]> {
    const maxConcurrent = this.config.maxConcurrentAgents || task.assignedAgents.length;

    console.log(`\n⚡ Running ${task.assignedAgents.length} agents in parallel (max concurrent: ${maxConcurrent})`);

    const agentPromises = task.assignedAgents.map(async (agentId) => {
      const agent = this.agents.get(agentId);
      if (!agent) {
        console.warn(`Agent ${agentId} not found, skipping...`);
        return null;
      }

      console.log(`📝 Starting agent: ${agent.name} (${agent.role})`);

      const sandbox = await this.provider.createSandbox(this.config.sandbox);
      this.activeSandboxes.set(sandbox.id, sandbox);

      try {
        const result = await sandbox.runAgent(agent, task.description);
        return result;
      } finally {
        await sandbox.destroy();
        this.activeSandboxes.delete(sandbox.id);
      }
    });

    // Execute with concurrency limit
    const results = await this.runWithConcurrencyLimit(agentPromises, maxConcurrent);

    return results.filter((r): r is AgentResult => r !== null);
  }

  private async executeHierarchical(task: SwarmTask): Promise<AgentResult[]> {
    console.log(`\n🏛️  Running hierarchical execution`);

    // First agent is the coordinator
    const coordinatorId = task.assignedAgents[0];
    const workerIds = task.assignedAgents.slice(1);

    const coordinator = this.agents.get(coordinatorId);
    if (!coordinator) {
      throw new Error(`Coordinator agent ${coordinatorId} not found`);
    }

    // Run coordinator to plan the work
    const coordinatorSandbox = await this.provider.createSandbox(this.config.sandbox);
    this.activeSandboxes.set(coordinatorSandbox.id, coordinatorSandbox);

    console.log(`📝 Coordinator: ${coordinator.name} is planning the work...`);

    const coordinatorResult = await coordinatorSandbox.runAgent(
      coordinator,
      `Plan and coordinate the following task among ${workerIds.length} worker agents:\n${task.description}`
    );

    await coordinatorSandbox.destroy();
    this.activeSandboxes.delete(coordinatorSandbox.id);

    const results: AgentResult[] = [coordinatorResult];

    // Run workers with the coordinator's plan
    if (coordinatorResult.success) {
      const workerPromises = workerIds.map(async (workerId) => {
        const worker = this.agents.get(workerId);
        if (!worker) {
          console.warn(`Worker agent ${workerId} not found, skipping...`);
          return null;
        }

        console.log(`📝 Worker: ${worker.name} executing assigned work...`);

        const sandbox = await this.provider.createSandbox(this.config.sandbox);
        this.activeSandboxes.set(sandbox.id, sandbox);

        try {
          return await sandbox.runAgent(
            worker,
            `Coordinator's plan:\n${coordinatorResult.output}\n\nExecute your part: ${task.description}`
          );
        } finally {
          await sandbox.destroy();
          this.activeSandboxes.delete(sandbox.id);
        }
      });

      const workerResults = await Promise.all(workerPromises);
      results.push(...workerResults.filter((r): r is AgentResult => r !== null));
    }

    return results;
  }

  private async runWithConcurrencyLimit<T>(
    promises: Promise<T>[],
    limit: number
  ): Promise<T[]> {
    const results: T[] = [];
    const executing: Promise<void>[] = [];

    for (const promise of promises) {
      const p = promise.then((result) => {
        results.push(result);
      });

      executing.push(p);

      if (executing.length >= limit) {
        await Promise.race(executing);
        executing.splice(
          executing.findIndex((e) => e === p),
          1
        );
      }
    }

    await Promise.all(executing);
    return results;
  }

  private printTaskSummary(task: SwarmTask, results: AgentResult[]): void {
    console.log('\n📊 Task Summary');
    console.log('═══════════════════════════════════════════════════════════');
    console.log(`Task: ${task.description}`);
    console.log(`Status: ${task.status}`);
    console.log(`Duration: ${task.completedAt && task.createdAt ? (task.completedAt.getTime() - task.createdAt.getTime()) / 1000 : 0}s`);
    console.log(`\nAgent Results (${results.length}):`);

    let totalTokens = { input: 0, output: 0 };

    results.forEach((result, index) => {
      const agent = this.agents.get(result.agentId);
      console.log(`\n${index + 1}. ${agent?.name || result.agentId}`);
      console.log(`   Status: ${result.success ? '✅ Success' : '❌ Failed'}`);

      if (result.tokenUsage) {
        console.log(
          `   Tokens: ${result.tokenUsage.input} in, ${result.tokenUsage.output} out`
        );
        totalTokens.input += result.tokenUsage.input;
        totalTokens.output += result.tokenUsage.output;
      }

      if (result.output) {
        const preview = result.output.substring(0, 100);
        console.log(`   Output: ${preview}${result.output.length > 100 ? '...' : ''}`);
      }

      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
    });

    console.log(`\nTotal Tokens: ${totalTokens.input} input, ${totalTokens.output} output`);
    console.log('═══════════════════════════════════════════════════════════\n');
  }

  getTaskStatus(taskId: string): SwarmTask | undefined {
    return this.tasks.get(taskId);
  }

  async shutdown(): Promise<void> {
    console.log('\n🛑 Shutting down swarm orchestrator...');

    // Destroy all active sandboxes
    await Promise.all(
      Array.from(this.activeSandboxes.values()).map(async (sandbox) => {
        try {
          await sandbox.destroy();
        } catch (error) {
          console.error(`Error destroying sandbox ${sandbox.id}:`, error);
        }
      })
    );

    this.activeSandboxes.clear();

    // Cleanup provider
    await this.provider.cleanup();

    console.log('✓ Shutdown complete');
  }
}
