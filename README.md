# 🐝 AI Agents Swarm

A powerful orchestration system for running multiple Claude AI agents in sandboxed environments using the Claude Agent SDK. Supports both E2B and Cloudflare sandbox providers.

## ✨ Features

- **Multiple Sandbox Providers**: Support for both E2B and Cloudflare sandboxes
- **Flexible Orchestration**: Sequential, parallel, and hierarchical execution strategies
- **Pre-configured Agents**: Ready-to-use agents for various roles (researcher, coder, reviewer, tester, etc.)
- **Type-Safe**: Written in TypeScript with full type definitions
- **Scalable**: Handle multiple concurrent agents with configurable limits
- **Production-Ready**: Built with error handling, cleanup, and monitoring

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                  Swarm Orchestrator                         │
│  - Task Management                                          │
│  - Agent Coordination                                       │
│  - Strategy Execution (Sequential/Parallel/Hierarchical)    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                ┌─────────────────────────┐
                │  Sandbox Provider Layer │
                └─────────────────────────┘
                   │                    │
                   ▼                    ▼
           ┌─────────────┐      ┌──────────────┐
           │ E2B Sandbox │      │ Cloudflare   │
           │  Provider   │      │ Sandbox      │
           └─────────────┘      └──────────────┘
                   │                    │
                   ▼                    ▼
         ┌──────────────────────────────────────┐
         │    Individual Agent Instances        │
         │  (Isolated sandboxed environments)   │
         └──────────────────────────────────────┘
```

## 📦 Installation

```bash
npm install
```

## ⚙️ Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Configure your API keys in `.env`:

```env
# Required: Anthropic API key for Claude
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# For E2B sandbox provider
E2B_API_KEY=your_e2b_api_key_here

# For Cloudflare sandbox provider
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token_here
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id_here
```

## 🚀 Quick Start

### Basic Example

```typescript
import { AgentSwarmOrchestrator, SwarmConfig } from './src/index.js';
import { researchAgent, coderAgent, reviewerAgent } from './src/examples/agents.js';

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
await swarm.initialize();

const task = await swarm.submitTask({
  description: 'Research REST API best practices, implement a sample API, and review it',
  assignedAgents: ['researcher', 'coder', 'reviewer'],
});

console.log('Task submitted:', task.id);
```

## 🎯 Orchestration Strategies

### 1. Sequential Execution

Agents execute one after another, with each agent receiving the previous agent's output as context.

**Best for**: Multi-step workflows where each step depends on the previous one.

```typescript
const config: SwarmConfig = {
  agents: [architectAgent, coderAgent, reviewerAgent, testAgent],
  sandbox: { provider: 'e2b' },
  orchestrationStrategy: 'sequential',
};

// Flow: Architect → Coder → Reviewer → Tester
```

**Use Cases**:
- Feature development pipeline
- Research → Design → Implementation
- Bug investigation and fix

### 2. Parallel Execution

Agents execute simultaneously, all working on the same task independently.

**Best for**: Independent analysis tasks that can run concurrently.

```typescript
const config: SwarmConfig = {
  agents: [reviewerAgent, securityAgent, testAgent, documentationAgent],
  sandbox: { provider: 'e2b' },
  orchestrationStrategy: 'parallel',
  maxConcurrentAgents: 4,
};

// All agents work simultaneously
```

**Use Cases**:
- Code analysis from multiple perspectives
- Parallel testing across different environments
- Multi-aspect code review

### 3. Hierarchical Execution

First agent acts as coordinator, planning work for other agents who execute in parallel.

**Best for**: Complex tasks requiring coordination and work distribution.

```typescript
const config: SwarmConfig = {
  agents: [architectAgent, debuggerAgent, testAgent, reviewerAgent],
  sandbox: { provider: 'e2b' },
  orchestrationStrategy: 'hierarchical',
};

// Architect coordinates → Workers execute plan in parallel
```

**Use Cases**:
- Large-scale refactoring
- Complex bug investigations
- System-wide optimizations

## 🤖 Pre-configured Agents

The swarm comes with 10 specialized agents:

| Agent | Role | Best For |
|-------|------|----------|
| **Research Agent** | Information gathering and analysis | Market research, technology evaluation |
| **Coder Agent** | Software development | Feature implementation, bug fixes |
| **Reviewer Agent** | Code quality assurance | Code reviews, quality checks |
| **Tester Agent** | Test creation and execution | Unit tests, integration tests |
| **Architect Agent** | System design and planning | Architecture design, technical planning |
| **Debugger Agent** | Bug investigation | Debugging, root cause analysis |
| **Documentation Agent** | Technical writing | API docs, user guides |
| **Security Agent** | Security analysis | Vulnerability scanning, security audits |
| **Deployment Agent** | CI/CD and DevOps | Pipeline setup, deployment automation |
| **Optimization Agent** | Performance optimization | Performance tuning, resource optimization |

## 📚 Example Use Cases

### Feature Development Workflow

```typescript
import { featureDevelopmentWorkflow } from './src/examples/use-cases.js';

// Architect → Coder → Reviewer → Tester → Documenter
await featureDevelopmentWorkflow();
```

### Parallel Code Analysis

```typescript
import { parallelCodeAnalysis } from './src/examples/use-cases.js';

// All agents analyze simultaneously:
// - Code quality review
// - Security audit
// - Test coverage analysis
// - Documentation check
await parallelCodeAnalysis();
```

### Bug Investigation

```typescript
import { hierarchicalBugInvestigation } from './src/examples/use-cases.js';

// Architect coordinates → Debugger, Tester, Reviewer work in parallel
await hierarchicalBugInvestigation();
```

## 🔧 Creating Custom Agents

```typescript
import { AgentConfig } from './src/types.js';

const myCustomAgent: AgentConfig = {
  id: 'custom-agent',
  name: 'My Custom Agent',
  role: 'Custom Role',
  systemPrompt: `You are a specialized agent that...
Your responsibilities:
- Task 1
- Task 2
- Task 3`,
  maxTurns: 10,
  tools: ['read_file', 'write_file', 'bash'],
};

swarm.addAgent(myCustomAgent);
```

## 🌐 Sandbox Providers

### E2B Sandbox

```typescript
import { E2BSandboxProvider } from './src/providers/e2b.js';

const provider = new E2BSandboxProvider(process.env.E2B_API_KEY);
await provider.initialize();
const sandbox = await provider.createSandbox({ provider: 'e2b' });
```

**Features**:
- Code interpreter support
- File system access
- Command execution
- Fast startup times

**Get API Key**: [e2b.dev](https://e2b.dev)

### Cloudflare Sandbox

```typescript
import { CloudflareSandboxProvider } from './src/providers/cloudflare.js';

const provider = new CloudflareSandboxProvider(
  process.env.CLOUDFLARE_API_TOKEN,
  process.env.CLOUDFLARE_ACCOUNT_ID
);
await provider.initialize();
const sandbox = await provider.createSandbox({ provider: 'cloudflare' });
```

**Features**:
- Global edge network
- Browser rendering capabilities
- Serverless architecture
- Automatic scaling

**Get API Token**: [Cloudflare Dashboard](https://dash.cloudflare.com)

## 📊 Monitoring and Debugging

The orchestrator provides detailed logging and task tracking:

```typescript
// Submit task
const task = await swarm.submitTask({
  description: 'Your task description',
  assignedAgents: ['agent1', 'agent2'],
});

// Check task status
const status = swarm.getTaskStatus(task.id);
console.log('Status:', status.status); // pending, running, completed, failed
console.log('Results:', status.result);

// View detailed summary
// Automatically printed on task completion with token usage
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build
npm run build

# Run tests
npm test

# Deploy to Cloudflare
npm run deploy:cloudflare
```

## 📝 API Reference

### SwarmOrchestrator

```typescript
class AgentSwarmOrchestrator {
  constructor(config: SwarmConfig)

  // Initialize the orchestrator
  async initialize(): Promise<void>

  // Add a new agent
  addAgent(config: AgentConfig): void

  // Remove an agent
  removeAgent(agentId: string): void

  // Submit a task to the swarm
  async submitTask(task: Omit<SwarmTask, 'id' | 'status' | 'createdAt'>): Promise<SwarmTask>

  // Get task status
  getTaskStatus(taskId: string): SwarmTask | undefined

  // Shutdown and cleanup
  async shutdown(): Promise<void>
}
```

### SwarmConfig

```typescript
interface SwarmConfig {
  agents: AgentConfig[];
  sandbox: SandboxConfig;
  orchestrationStrategy: 'sequential' | 'parallel' | 'hierarchical';
  maxConcurrentAgents?: number;
}
```

## 🔐 Security Considerations

- **Sandbox Isolation**: All agents run in isolated sandbox environments
- **API Key Security**: Store API keys in environment variables, never in code
- **Resource Limits**: Configure timeouts and resource limits for sandboxes
- **Code Review**: Review agent-generated code before deploying to production
- **Access Control**: Use appropriate permissions for file system and network access

## 💰 Cost Considerations

- **Tokens**: Claude API calls are the primary cost
- **Sandboxes**: E2B and Cloudflare charge for compute time (~$0.05/hour minimum)
- **Optimization Tips**:
  - Use `maxConcurrentAgents` to limit parallel execution
  - Set appropriate timeouts to prevent runaway agents
  - Use sequential execution when order matters to reduce retries
  - Monitor token usage with the built-in tracking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT

## 🔗 Resources

- [Claude Agent SDK Documentation](https://docs.anthropic.com/claude/docs/agent-sdk)
- [E2B Documentation](https://e2b.dev/docs)
- [Cloudflare Sandbox Documentation](https://developers.cloudflare.com/workers/runtime-apis/sandbox/)
- [Example: Claude in the Box](https://github.com/craigsdennis/claude-in-the-box)

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check the [Claude Agent SDK docs](https://docs.anthropic.com/claude/docs/agent-sdk)
- Join the [Anthropic Discord](https://discord.gg/anthropic)

---

Built with ❤️ using Claude Agent SDK