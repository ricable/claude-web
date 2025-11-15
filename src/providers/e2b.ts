/**
 * E2B Sandbox Provider Implementation
 */

import { Sandbox } from '@e2b/code-interpreter';
import { BaseSandboxProvider } from './base.js';
import { SandboxConfig, SandboxInstance, AgentConfig, AgentResult } from '../types.js';

export class E2BSandboxProvider extends BaseSandboxProvider {
  name = 'E2B';
  private apiKey: string;
  private activeSandboxes: Map<string, Sandbox> = new Map();

  constructor(apiKey: string) {
    super();
    this.apiKey = apiKey;
  }

  async initialize(): Promise<void> {
    if (!this.apiKey) {
      throw new Error('E2B API key is required');
    }
    this.isInitialized = true;
    console.log('✓ E2B provider initialized');
  }

  async createSandbox(config: SandboxConfig): Promise<SandboxInstance> {
    this.ensureInitialized();

    const sandbox = await Sandbox.create({
      apiKey: this.apiKey,
      timeout: config.timeout || 300000, // 5 minutes default
    });

    this.activeSandboxes.set(sandbox.sandboxId, sandbox);

    return new E2BSandboxInstance(sandbox, this.apiKey);
  }

  async cleanup(): Promise<void> {
    console.log(`Cleaning up ${this.activeSandboxes.size} E2B sandboxes...`);

    await Promise.all(
      Array.from(this.activeSandboxes.values()).map(async (sandbox) => {
        try {
          await sandbox.kill();
        } catch (error) {
          console.error(`Error killing sandbox ${sandbox.sandboxId}:`, error);
        }
      })
    );

    this.activeSandboxes.clear();
    this.isInitialized = false;
    console.log('✓ E2B cleanup completed');
  }
}

class E2BSandboxInstance implements SandboxInstance {
  id: string;
  provider = 'E2B';
  private sandbox: Sandbox;
  private apiKey: string;

  constructor(sandbox: Sandbox, apiKey: string) {
    this.sandbox = sandbox;
    this.id = sandbox.sandboxId;
    this.apiKey = apiKey;
  }

  async runAgent(agentConfig: AgentConfig, task: string): Promise<AgentResult> {
    console.log(`[${this.id}] Running agent ${agentConfig.name} on task: ${task.substring(0, 50)}...`);

    try {
      // Install Claude Agent SDK in the sandbox
      await this.execute('npm install -g @anthropic-ai/claude-code');

      // Create a working directory
      await this.execute('mkdir -p /home/user/workspace && cd /home/user/workspace');

      // Set up environment variables
      await this.sandbox.commands.run(`export ANTHROPIC_API_KEY="${this.apiKey}"`);

      // Create agent configuration file
      const agentScript = `
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const messages = [];

// System prompt
messages.push({
  role: 'user',
  content: \`${agentConfig.systemPrompt}\\n\\nTask: ${task}\`,
});

async function runAgent() {
  const response = await client.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8096,
    messages: messages,
  });

  console.log(JSON.stringify({
    content: response.content[0].text,
    usage: response.usage,
  }));
}

runAgent();
`;

      await this.uploadFile('/home/user/workspace/agent.mjs', agentScript);

      // Run the agent
      const result = await this.execute('cd /home/user/workspace && node agent.mjs');

      // Parse result
      const parsed = JSON.parse(result);

      return {
        agentId: agentConfig.id,
        success: true,
        output: parsed.content,
        tokenUsage: {
          input: parsed.usage.input_tokens,
          output: parsed.usage.output_tokens,
        },
      };
    } catch (error) {
      console.error(`[${this.id}] Agent execution failed:`, error);
      return {
        agentId: agentConfig.id,
        success: false,
        output: '',
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }

  async uploadFile(path: string, content: string): Promise<void> {
    await this.sandbox.files.write(path, content);
  }

  async downloadFile(path: string): Promise<string> {
    const content = await this.sandbox.files.read(path);
    return content;
  }

  async execute(command: string): Promise<string> {
    const result = await this.sandbox.commands.run(command);

    if (result.error) {
      throw new Error(result.error);
    }

    return result.stdout + result.stderr;
  }

  async destroy(): Promise<void> {
    await this.sandbox.kill();
    console.log(`✓ Sandbox ${this.id} destroyed`);
  }
}
