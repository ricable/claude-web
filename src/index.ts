/**
 * AI Agents Swarm - Main Entry Point
 *
 * This module provides a complete swarm orchestration system for running
 * multiple Claude AI agents in sandboxed environments (E2B or Cloudflare).
 */

export { AgentSwarmOrchestrator } from './orchestrator.js';
export { E2BSandboxProvider } from './providers/e2b.js';
export { CloudflareSandboxProvider } from './providers/cloudflare.js';
export { BaseSandboxProvider } from './providers/base.js';

export type {
  AgentConfig,
  SandboxConfig,
  SwarmTask,
  AgentMessage,
  AgentResult,
  SwarmConfig,
  SandboxProvider,
  SandboxInstance,
  SwarmOrchestrator,
} from './types.js';

export {
  researchAgent,
  coderAgent,
  reviewerAgent,
  testAgent,
  architectAgent,
  debuggerAgent,
  documentationAgent,
  securityAgent,
  deploymentAgent,
  optimizationAgent,
} from './examples/agents.js';

// Example usage
import { AgentSwarmOrchestrator } from './orchestrator.js';
import { SwarmConfig } from './types.js';
import { researchAgent, coderAgent, reviewerAgent } from './examples/agents.js';

async function main() {
  console.log('🐝 AI Agents Swarm Demo\n');

  // Example configuration
  const config: SwarmConfig = {
    agents: [researchAgent, coderAgent, reviewerAgent],
    sandbox: {
      provider: 'e2b', // or 'cloudflare'
      apiKey: process.env.E2B_API_KEY,
      timeout: 600000, // 10 minutes
    },
    orchestrationStrategy: 'sequential',
  };

  const swarm = new AgentSwarmOrchestrator(config);

  try {
    await swarm.initialize();

    // Submit a task
    const task = await swarm.submitTask({
      description: 'Research best practices for REST API design, implement a sample API, and review the implementation',
      assignedAgents: ['researcher', 'coder', 'reviewer'],
    });

    console.log(`\n✅ Task submitted: ${task.id}`);
    console.log(`   Description: ${task.description}`);
    console.log(`   Agents: ${task.assignedAgents.join(', ')}\n`);

    // In a real application, you would poll for status or use webhooks
    // For demo purposes, wait a bit and check status
    await new Promise((resolve) => setTimeout(resolve, 60000)); // Wait 1 minute

    const status = swarm.getTaskStatus(task.id);
    if (status) {
      console.log(`\nTask Status: ${status.status}`);
      if (status.result) {
        console.log('\nResults:');
        status.result.forEach((result: any, index: number) => {
          console.log(`\n${index + 1}. Agent: ${result.agentId}`);
          console.log(`   Success: ${result.success}`);
          console.log(`   Output: ${result.output.substring(0, 200)}...`);
        });
      }
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await swarm.shutdown();
  }
}

// Run if this is the main module
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}
