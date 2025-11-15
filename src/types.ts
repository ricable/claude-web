/**
 * Core types for AI Agents Swarm
 */

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  systemPrompt: string;
  maxTurns?: number;
  tools?: string[];
}

export interface SandboxConfig {
  provider: 'e2b' | 'cloudflare';
  apiKey?: string;
  timeout?: number;
  memory?: number;
  cpu?: number;
}

export interface SwarmTask {
  id: string;
  description: string;
  assignedAgents: string[];
  status: 'pending' | 'running' | 'completed' | 'failed';
  result?: any;
  error?: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface AgentMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  agentId?: string;
}

export interface AgentResult {
  agentId: string;
  success: boolean;
  output: string;
  artifacts?: Map<string, string>;
  error?: string;
  tokenUsage?: {
    input: number;
    output: number;
  };
}

export interface SwarmConfig {
  agents: AgentConfig[];
  sandbox: SandboxConfig;
  orchestrationStrategy: 'sequential' | 'parallel' | 'hierarchical';
  maxConcurrentAgents?: number;
}

export interface SandboxProvider {
  name: string;
  initialize(): Promise<void>;
  createSandbox(config: SandboxConfig): Promise<SandboxInstance>;
  cleanup(): Promise<void>;
}

export interface SandboxInstance {
  id: string;
  provider: string;
  runAgent(agentConfig: AgentConfig, task: string): Promise<AgentResult>;
  uploadFile(path: string, content: string): Promise<void>;
  downloadFile(path: string): Promise<string>;
  execute(command: string): Promise<string>;
  destroy(): Promise<void>;
}

export interface SwarmOrchestrator {
  addAgent(config: AgentConfig): void;
  removeAgent(agentId: string): void;
  submitTask(task: Omit<SwarmTask, 'id' | 'status' | 'createdAt'>): Promise<SwarmTask>;
  getTaskStatus(taskId: string): SwarmTask | undefined;
  shutdown(): Promise<void>;
}
