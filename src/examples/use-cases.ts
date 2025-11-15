/**
 * Example Use Cases for AI Agent Swarm
 */

import { AgentSwarmOrchestrator } from '../orchestrator.js';
import { SwarmConfig } from '../types.js';
import {
  researchAgent,
  coderAgent,
  reviewerAgent,
  testAgent,
  architectAgent,
  debuggerAgent,
  documentationAgent,
  securityAgent,
} from './agents.js';

/**
 * Example 1: Sequential Feature Development
 * Architect -> Coder -> Reviewer -> Tester -> Documenter
 */
export async function featureDevelopmentWorkflow() {
  const config: SwarmConfig = {
    agents: [architectAgent, coderAgent, reviewerAgent, testAgent, documentationAgent],
    sandbox: {
      provider: 'e2b',
      timeout: 600000, // 10 minutes
    },
    orchestrationStrategy: 'sequential',
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  const task = await swarm.submitTask({
    description: 'Implement a user authentication system with JWT tokens',
    assignedAgents: ['architect', 'coder', 'reviewer', 'tester', 'documenter'],
  });

  console.log('Task submitted:', task.id);

  // Wait for completion (in production, you'd poll or use events)
  await new Promise((resolve) => setTimeout(resolve, 5000));

  const status = swarm.getTaskStatus(task.id);
  console.log('Task status:', status);

  await swarm.shutdown();
}

/**
 * Example 2: Parallel Code Analysis
 * Multiple agents analyze different aspects simultaneously
 */
export async function parallelCodeAnalysis() {
  const config: SwarmConfig = {
    agents: [reviewerAgent, securityAgent, testAgent, documentationAgent],
    sandbox: {
      provider: 'e2b',
      timeout: 600000,
    },
    orchestrationStrategy: 'parallel',
    maxConcurrentAgents: 4,
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  const task = await swarm.submitTask({
    description: 'Analyze the codebase in /project for quality, security, test coverage, and documentation',
    assignedAgents: ['reviewer', 'security', 'tester', 'documenter'],
  });

  console.log('Analysis started:', task.id);

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const status = swarm.getTaskStatus(task.id);
  console.log('Analysis results:', status);

  await swarm.shutdown();
}

/**
 * Example 3: Hierarchical Bug Investigation
 * Coordinator plans the investigation, workers execute specific tasks
 */
export async function hierarchicalBugInvestigation() {
  const config: SwarmConfig = {
    agents: [architectAgent, debuggerAgent, testAgent, reviewerAgent],
    sandbox: {
      provider: 'e2b',
      timeout: 900000, // 15 minutes
    },
    orchestrationStrategy: 'hierarchical',
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  const task = await swarm.submitTask({
    description: `Investigate and fix the memory leak reported in issue #123.
The application crashes after processing 10,000 requests.
Error logs show increasing memory usage in the request handler.`,
    assignedAgents: ['architect', 'debugger', 'tester', 'reviewer'],
  });

  console.log('Investigation started:', task.id);

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const status = swarm.getTaskStatus(task.id);
  console.log('Investigation results:', status);

  await swarm.shutdown();
}

/**
 * Example 4: Research-Driven Development
 * Research best practices, then implement
 */
export async function researchDrivenDevelopment() {
  const config: SwarmConfig = {
    agents: [researchAgent, architectAgent, coderAgent, testAgent],
    sandbox: {
      provider: 'cloudflare',
      timeout: 600000,
    },
    orchestrationStrategy: 'sequential',
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  const task = await swarm.submitTask({
    description: `Research and implement a caching strategy for our API.
Consider Redis, Memcached, and in-memory options.
Implement the best solution with comprehensive tests.`,
    assignedAgents: ['researcher', 'architect', 'coder', 'tester'],
  });

  console.log('Research and development started:', task.id);

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const status = swarm.getTaskStatus(task.id);
  console.log('Task status:', status);

  await swarm.shutdown();
}

/**
 * Example 5: Multi-Agent Code Review
 * Different agents review different aspects in parallel
 */
export async function comprehensiveCodeReview() {
  const config: SwarmConfig = {
    agents: [reviewerAgent, securityAgent, testAgent],
    sandbox: {
      provider: 'e2b',
      timeout: 600000,
    },
    orchestrationStrategy: 'parallel',
    maxConcurrentAgents: 3,
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  const task = await swarm.submitTask({
    description: 'Review pull request #456 focusing on code quality, security, and test coverage',
    assignedAgents: ['reviewer', 'security', 'tester'],
  });

  console.log('Code review started:', task.id);

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const status = swarm.getTaskStatus(task.id);
  console.log('Review results:', status);

  await swarm.shutdown();
}

/**
 * Example 6: Dynamic Task Allocation
 * Add agents dynamically based on needs
 */
export async function dynamicSwarm() {
  const config: SwarmConfig = {
    agents: [architectAgent],
    sandbox: {
      provider: 'e2b',
      timeout: 600000,
    },
    orchestrationStrategy: 'sequential',
  };

  const swarm = new AgentSwarmOrchestrator(config);
  await swarm.initialize();

  // Start with just architect
  const task1 = await swarm.submitTask({
    description: 'Design a microservices architecture for e-commerce platform',
    assignedAgents: ['architect'],
  });

  // Wait for architect to complete
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // Add more agents based on the architecture plan
  swarm.addAgent(coderAgent);
  swarm.addAgent(testAgent);
  swarm.addAgent(deploymentAgent);

  const task2 = await swarm.submitTask({
    description: 'Implement the user service from the architecture plan',
    assignedAgents: ['coder', 'tester', 'deployer'],
  });

  console.log('Dynamic swarm tasks:', task1.id, task2.id);

  await swarm.shutdown();
}
