# CLAUDE.md - AI Assistant Guide for claude-web

**Last Updated**: 2025-11-15
**Repository**: claude-web
**Primary Branch**: claude/claude-md-mi0pc9v44yb982m1-016YpVfNXgi8aGuyNqoQorf9

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Critical Rules for AI Assistants](#critical-rules-for-ai-assistants)
4. [Development Workflow](#development-workflow)
5. [Claude-Flow Orchestration](#claude-flow-orchestration)
6. [File Organization Guidelines](#file-organization-guidelines)
7. [Git Workflow](#git-workflow)
8. [Configuration Reference](#configuration-reference)
9. [Available Tools & Commands](#available-tools--commands)
10. [Best Practices](#best-practices)

---

## Project Overview

### What is This Repository?

**claude-web** is a Claude-Flow orchestration framework project configured for AI-driven development with swarm intelligence and advanced automation capabilities.

**Current State**: Bootstrap/Template Project
- **Status**: Initialized with full claude-flow framework
- **Application Code**: None yet (ready for development)
- **Configuration**: Complete and production-ready
- **Purpose**: AI agent coordination and collaborative development

### Technology Stack

```json
{
  "framework": "claude-flow v2.7.33",
  "runtime": "Node.js v20+",
  "package_manager": "npm v9+",
  "orchestration": "MCP (Model Context Protocol)",
  "git": "Initialized repository"
}
```

### Key Capabilities

- **Multi-Agent Coordination**: 54+ specialized agent types
- **Swarm Intelligence**: Hierarchical, mesh, and adaptive topologies
- **SPARC Methodology**: Specification, Pseudocode, Architecture, Refinement, Completion
- **Automated Workflows**: Hook-based automation for pre/post operations
- **GitHub Integration**: PR management, issue triage, code review
- **Performance Optimization**: 2.8-4.4x speed improvements via parallel execution

---

## Repository Structure

### Current File Tree

```
claude-web/
├── .git/                          # Git repository
├── .claude/                       # Claude-Flow configuration (144 KB)
│   ├── commands/                  # 63 command documentation files
│   │   ├── agents/               # Agent type & coordination (5 files)
│   │   ├── analysis/             # Bottleneck detection, performance (4 files)
│   │   ├── automation/           # Auto-agent spawning, workflows (4 files)
│   │   ├── github/               # GitHub integration & swarm (6 files)
│   │   ├── hive-mind/            # Collective intelligence (12 files)
│   │   ├── hooks/                # Pre/post operation hooks (6 files)
│   │   ├── monitoring/           # Real-time metrics (4 files)
│   │   ├── optimization/         # Topology & cache optimization (4 files)
│   │   ├── swarm/                # Core swarm orchestration (10 files)
│   │   ├── training/             # Neural pattern learning (4 files)
│   │   └── workflows/            # Workflow management (4 files)
│   ├── helpers/                   # Utility scripts (6 files)
│   │   ├── checkpoint-manager.sh
│   │   ├── github-safe.js
│   │   ├── github-setup.sh
│   │   ├── quick-start.sh
│   │   ├── setup-mcp.sh
│   │   └── standard-checkpoint-hooks.sh
│   ├── settings.json              # Claude Code environment config
│   └── statusline-command.sh      # Real-time status display
├── .gitignore                     # Excludes node_modules, .swarm/, etc.
├── package.json                   # Project dependencies
├── package-lock.json              # Dependency lock file
├── CLAUDE.md                      # This file
└── README.md                      # Project README

# Directories to create during development:
/src         - Application source code (TO BE CREATED)
/tests       - Test files (TO BE CREATED)
/docs        - Documentation (TO BE CREATED)
/config      - Configuration files (TO BE CREATED)
/scripts     - Utility scripts (TO BE CREATED)
/examples    - Example code (TO BE CREATED)
```

### Generated Directories (Git-Ignored)

These directories are created by claude-flow during operation:

```
.swarm/                 # Swarm coordination state
.hive-mind/             # Collective intelligence data
.claude-flow/           # Framework runtime data
memory/                 # Cross-session memory
  ├── sessions/         # Session state
  ├── agents/           # Agent memory
  └── claude-flow-data.json
coordination/           # Orchestration data
  ├── memory_bank/
  ├── subtasks/
  └── orchestration/
node_modules/           # NPM dependencies
```

---

## Critical Rules for AI Assistants

### 🚨 ABSOLUTE REQUIREMENTS

1. **CONCURRENT EXECUTION ONLY**
   - ALL operations MUST be batched in a single message
   - NEVER split related operations across multiple messages
   - Performance gain: 2.8-4.4x speedup

2. **FILE ORGANIZATION**
   - **NEVER** save working files to the root directory
   - **ALWAYS** use appropriate subdirectories (`/src`, `/tests`, `/docs`, etc.)
   - **EXCEPTION**: Configuration files (package.json, .gitignore, etc.)

3. **USE CLAUDE CODE'S TASK TOOL**
   - Primary method for spawning agents
   - MCP tools are for coordination setup ONLY
   - Task tool executes actual work

### ⚡ GOLDEN RULE: "1 MESSAGE = ALL RELATED OPERATIONS"

**Mandatory Patterns:**

```javascript
// ✅ CORRECT: Single message with ALL operations
[Single Message]:
  // Spawn ALL agents concurrently
  Task("Research agent", "Full instructions...", "researcher")
  Task("Coder agent", "Full instructions...", "coder")
  Task("Tester agent", "Full instructions...", "tester")
  Task("Reviewer agent", "Full instructions...", "reviewer")

  // Batch ALL todos (5-10+ minimum)
  TodoWrite { todos: [...all todos...] }

  // Batch ALL file operations
  Write "src/server.js"
  Write "src/client.js"
  Read "package.json"
  Edit "README.md"

  // Batch ALL bash commands
  Bash "mkdir -p src/{components,utils,services}"
  Bash "npm install express"
  Bash "git add ."
```

```javascript
// ❌ WRONG: Multiple messages
Message 1: Task("agent 1")
Message 2: TodoWrite { todo 1 }
Message 3: Write "file.js"
Message 4: Bash "npm install"
// This breaks parallel coordination and loses 2.8-4.4x performance!
```

---

## Development Workflow

### SPARC Methodology

SPARC = **S**pecification, **P**seudocode, **A**rchitecture, **R**efinement, **C**ompletion

#### Phase-by-Phase Workflow

```bash
# 1. SPECIFICATION & PSEUDOCODE
npx claude-flow sparc run spec-pseudocode "Build user authentication system"

# 2. ARCHITECTURE
npx claude-flow sparc run architect "Design auth system architecture"

# 3. REFINEMENT (TDD)
npx claude-flow sparc tdd "Implement authentication with tests"

# 4. COMPLETION & INTEGRATION
npx claude-flow sparc run integration "Integrate auth into existing app"

# FULL PIPELINE (all phases at once)
npx claude-flow sparc pipeline "Complete user authentication feature"

# PARALLEL EXECUTION (faster)
npx claude-flow sparc batch spec-pseudocode,architect,tdd "Auth system"
```

### Standard Development Flow

```javascript
// STEP 1: Initialize swarm coordination (optional, for complex tasks)
[Message 1 - Optional Coordination Setup]:
  mcp__claude-flow__swarm_init { topology: "mesh", maxAgents: 6 }
  mcp__claude-flow__agent_spawn { type: "researcher" }
  mcp__claude-flow__agent_spawn { type: "coder" }
  mcp__claude-flow__agent_spawn { type: "tester" }

// STEP 2: Execute with Claude Code Task tool (REQUIRED)
[Message 2 - Parallel Execution]:
  // Spawn ALL agents concurrently
  Task("Researcher", "Analyze requirements for feature X. Store findings in memory.", "researcher")
  Task("Backend Dev", "Implement API endpoints. Use hooks for coordination.", "backend-dev")
  Task("Frontend Dev", "Create React components. Check memory for API contracts.", "coder")
  Task("Tester", "Write comprehensive tests. Achieve 90%+ coverage.", "tester")
  Task("Reviewer", "Review code quality and security. Document findings.", "reviewer")

  // Batch ALL todos
  TodoWrite { todos: [
    {content: "Research feature requirements", status: "in_progress", activeForm: "Researching..."},
    {content: "Design API endpoints", status: "pending", activeForm: "Designing..."},
    {content: "Implement backend logic", status: "pending", activeForm: "Implementing..."},
    {content: "Create frontend UI", status: "pending", activeForm: "Creating..."},
    {content: "Write unit tests", status: "pending", activeForm: "Writing tests..."},
    {content: "Integration testing", status: "pending", activeForm: "Testing integration..."},
    {content: "Code review", status: "pending", activeForm: "Reviewing code..."},
    {content: "Documentation", status: "pending", activeForm: "Documenting..."}
  ]}

  // Create directory structure
  Bash "mkdir -p src/{components,services,utils,types} tests/{unit,integration} docs"

  // Initial file setup (if needed)
  Write "src/services/api.ts"
  Write "src/components/FeatureX.tsx"
  Write "tests/unit/api.test.ts"
  Write "docs/feature-x.md"

// STEP 3: Monitor and coordinate
[Message 3 - Check Status]:
  mcp__claude-flow__swarm_status {}
  mcp__claude-flow__task_results { taskId: "all" }
```

### Agent Coordination Protocol

**Every agent spawned via Task tool MUST follow:**

#### 1️⃣ BEFORE Starting Work

```bash
# Load context and prepare
npx claude-flow hooks pre-task --description "Implement authentication API"
npx claude-flow hooks session-restore --session-id "swarm-auth-001"
```

#### 2️⃣ DURING Work

```bash
# After each significant change
npx claude-flow hooks post-edit --file "src/auth.js" --memory-key "swarm/backend/auth-step-1"
npx claude-flow hooks notify --message "Authentication middleware complete"
```

#### 3️⃣ AFTER Completing Work

```bash
# Finalize and export
npx claude-flow hooks post-task --task-id "auth-implementation"
npx claude-flow hooks session-end --export-metrics true
```

---

## Claude-Flow Orchestration

### 🚀 Available Agents (54 Total)

#### Core Development (5 agents)
- `coder` - General-purpose coding
- `reviewer` - Code review and quality
- `tester` - Test creation and validation
- `planner` - Task planning and organization
- `researcher` - Research and analysis

#### Swarm Coordination (5 agents)
- `hierarchical-coordinator` - Tree-based coordination
- `mesh-coordinator` - Peer-to-peer coordination
- `adaptive-coordinator` - Dynamic topology
- `collective-intelligence-coordinator` - Hive-mind coordination
- `swarm-memory-manager` - Shared memory management

#### Consensus & Distributed (7 agents)
- `byzantine-coordinator` - Byzantine fault tolerance
- `raft-manager` - Raft consensus protocol
- `gossip-coordinator` - Gossip-based coordination
- `consensus-builder` - Multi-agent consensus
- `crdt-synchronizer` - Conflict-free replication
- `quorum-manager` - Quorum-based decisions
- `security-manager` - Security validation

#### Performance & Optimization (5 agents)
- `perf-analyzer` - Performance analysis
- `performance-benchmarker` - Benchmarking
- `task-orchestrator` - Task distribution
- `memory-coordinator` - Memory optimization
- `smart-agent` - Intelligent agent selection

#### GitHub & Repository (9 agents)
- `github-modes` - GitHub operation modes
- `pr-manager` - Pull request management
- `code-review-swarm` - Collaborative code review
- `issue-tracker` - Issue triage and management
- `release-manager` - Release coordination
- `workflow-automation` - CI/CD automation
- `project-board-sync` - Project board updates
- `repo-architect` - Repository structure design
- `multi-repo-swarm` - Multi-repository coordination

#### SPARC Methodology (6 agents)
- `sparc-coord` - SPARC coordination
- `sparc-coder` - SPARC-aware coding
- `specification` - Requirements specification
- `pseudocode` - Algorithm design
- `architecture` - System architecture
- `refinement` - Iterative refinement

#### Specialized Development (8 agents)
- `backend-dev` - Backend development
- `mobile-dev` - Mobile app development
- `ml-developer` - Machine learning
- `cicd-engineer` - CI/CD pipeline engineering
- `api-docs` - API documentation
- `system-architect` - System design
- `code-analyzer` - Code analysis
- `base-template-generator` - Template generation

#### Testing & Validation (2 agents)
- `tdd-london-swarm` - TDD London school approach
- `production-validator` - Production readiness validation

#### Migration & Planning (2 agents)
- `migration-planner` - Migration strategy
- `swarm-init` - Swarm initialization

### 🎯 Claude Code vs MCP Tools

#### Claude Code Task Tool - PRIMARY EXECUTION
**Use for ALL actual work:**
- Spawning agents that write code
- File operations (Read, Write, Edit, Glob, Grep)
- Bash commands and system operations
- Implementation and coding
- Testing and debugging
- Git operations
- Package management
- TodoWrite and task tracking

#### MCP Tools - COORDINATION ONLY
**Use for high-level strategy:**
- `swarm_init` - Initialize coordination topology
- `agent_spawn` - Define agent types for coordination
- `task_orchestrate` - Orchestrate high-level workflows
- `swarm_status` - Check coordination status
- `memory_usage` - View shared memory
- `neural_train` - Train patterns from success
- `github_swarm` - GitHub integration coordination

**CRITICAL**: MCP coordinates the strategy, Claude Code's Task tool executes the work!

---

## File Organization Guidelines

### Directory Structure Rules

#### ✅ CORRECT: Organized Structure

```
claude-web/
├── src/                    # ALL source code goes here
│   ├── components/         # UI components
│   ├── services/           # Business logic
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript types
│   └── index.ts           # Entry point
├── tests/                  # ALL tests go here
│   ├── unit/              # Unit tests
│   ├── integration/       # Integration tests
│   └── e2e/               # End-to-end tests
├── docs/                   # ALL documentation goes here
│   ├── api/               # API documentation
│   ├── guides/            # User guides
│   └── architecture.md    # Architecture docs
├── config/                 # Configuration files
│   ├── development.json
│   └── production.json
├── scripts/                # Utility scripts
│   ├── build.sh
│   └── deploy.sh
├── examples/               # Example code
│   └── sample-usage.ts
└── [config files]          # Root: ONLY config files
```

#### ❌ WRONG: Files in Root

```
claude-web/
├── component.tsx          # ❌ NO! Goes in src/components/
├── test.js                # ❌ NO! Goes in tests/
├── notes.md               # ❌ NO! Goes in docs/
└── helper.ts              # ❌ NO! Goes in src/utils/
```

### File Naming Conventions

```javascript
// Source files
src/
├── userService.ts         # camelCase for files
├── UserComponent.tsx      # PascalCase for React components
├── api-client.ts          # kebab-case acceptable
└── types/
    └── User.ts            # PascalCase for type files

// Tests
tests/
├── userService.test.ts    # Match source file + .test
├── UserComponent.spec.tsx # .spec also acceptable
└── integration/
    └── auth-flow.test.ts

// Documentation
docs/
├── API.md                 # PascalCase for major docs
├── getting-started.md     # kebab-case for guides
└── architecture.md        # lowercase for technical docs
```

### Modular Design Principles

1. **File Size**: Keep files under 500 lines
2. **Single Responsibility**: One primary purpose per file
3. **Clear Naming**: Names should describe purpose
4. **Logical Grouping**: Related files in same directory
5. **Separation of Concerns**: Separate data, logic, and presentation

---

## Git Workflow

### Branch Strategy

**Current Development Branch:**
```
claude/claude-md-mi0pc9v44yb982m1-016YpVfNXgi8aGuyNqoQorf9
```

**Branch Naming Convention:**
```
claude/<description>-<session-id>
```

### Commit Guidelines

#### Creating Commits

```bash
# 1. Check status and diff
git status
git diff

# 2. Stage relevant files
git add src/components/NewFeature.tsx
git add tests/NewFeature.test.tsx

# 3. Commit with clear message
git commit -m "$(cat <<'EOF'
Add user authentication feature

- Implement JWT token generation
- Add login/logout endpoints
- Create authentication middleware
- Add comprehensive test coverage (95%)
EOF
)"

# 4. Verify commit
git log -1 --stat
```

#### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation only
- `style` - Code style changes (formatting, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

**Example:**
```
feat: Add user authentication system

- Implement JWT-based authentication
- Create login and logout endpoints
- Add authentication middleware for protected routes
- Include comprehensive test suite with 95% coverage

Closes #123
```

### Push Strategy

```bash
# Push to development branch (with retry logic)
git push -u origin claude/claude-md-mi0pc9v44yb982m1-016YpVfNXgi8aGuyNqoQorf9

# If push fails (network issues), retry with exponential backoff:
# Wait 2s, retry
# Wait 4s, retry
# Wait 8s, retry
# Wait 16s, retry (max 4 retries)
```

### Pull Request Process

```bash
# 1. Ensure branch is up to date
git fetch origin
git pull origin claude/claude-md-mi0pc9v44yb982m1-016YpVfNXgi8aGuyNqoQorf9

# 2. Review changes since branch divergence
git log main..HEAD
git diff main...HEAD

# 3. Create PR using GitHub CLI (if available) or web interface
# Note: gh CLI is not available in this environment
# User should create PR manually with:
# - Clear title describing the change
# - Summary of changes (bullet points)
# - Test plan checklist
# - Link to related issues
```

---

## Configuration Reference

### package.json

```json
{
  "name": "claude-web",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "devDependencies": {
    "claude-flow": "^2.7.33"
  }
}
```

**Add Scripts During Development:**
```json
{
  "scripts": {
    "dev": "node src/index.js",
    "build": "tsc",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "lint": "eslint src/**/*.{js,ts,tsx}",
    "format": "prettier --write src/**/*.{js,ts,tsx}"
  }
}
```

### .claude/settings.json

**Environment Variables:**
```json
{
  "env": {
    "CLAUDE_FLOW_AUTO_COMMIT": "false",      // Manual commits
    "CLAUDE_FLOW_AUTO_PUSH": "false",        // Manual pushes
    "CLAUDE_FLOW_HOOKS_ENABLED": "true",     // Enable automation hooks
    "CLAUDE_FLOW_TELEMETRY_ENABLED": "true", // Track metrics
    "CLAUDE_FLOW_REMOTE_EXECUTION": "true",  // Allow remote agents
    "CLAUDE_FLOW_CHECKPOINTS_ENABLED": "true" // Enable rollback points
  }
}
```

**Permissions:**
- Allows: claude-flow commands, npm operations, git operations
- Denies: Destructive commands (rm -rf /)

**Hooks:**
- **PreToolUse**: Validates safety, loads context before operations
- **PostToolUse**: Formats code, updates memory after operations
- **PreCompact**: Provides guidance before context compaction
- **Stop**: Generates summary and exports metrics on session end

### .gitignore

**Excluded from Git:**
```
node_modules/           # Dependencies
.swarm/                 # Swarm state
.hive-mind/             # Hive-mind data
.claude-flow/           # Framework runtime
memory/                 # Cross-session memory
coordination/           # Orchestration data
*.db, *.sqlite         # Database files
```

---

## Available Tools & Commands

### Claude-Flow Commands

#### Core SPARC Commands
```bash
# List available modes
npx claude-flow sparc modes

# Run specific mode
npx claude-flow sparc run <mode> "<task>"

# Complete TDD workflow
npx claude-flow sparc tdd "<feature>"

# Get mode details
npx claude-flow sparc info <mode>

# Parallel execution
npx claude-flow sparc batch <modes> "<task>"

# Full pipeline
npx claude-flow sparc pipeline "<task>"
```

#### Swarm Commands
```bash
# Initialize swarm
npx claude-flow swarm init --topology mesh --max-agents 10

# Spawn agent
npx claude-flow swarm spawn --type coder --task "Build API"

# Check status
npx claude-flow swarm status

# Scale swarm
npx claude-flow swarm scale --agents 20

# Stop swarm
npx claude-flow swarm stop
```

#### Hive-Mind Commands
```bash
# Initialize hive-mind
npx claude-flow hive-mind init --consensus-type raft

# Join session
npx claude-flow hive-mind join --session-id <id>

# Query collective memory
npx claude-flow hive-mind memory --query "authentication patterns"

# Get metrics
npx claude-flow hive-mind metrics

# Stop hive-mind
npx claude-flow hive-mind stop
```

#### Hook Commands
```bash
# Pre-task hook
npx claude-flow hooks pre-task --description "<task>"

# Post-edit hook
npx claude-flow hooks post-edit --file "<path>" --memory-key "<key>"

# Session restore
npx claude-flow hooks session-restore --session-id "<id>"

# Session end
npx claude-flow hooks session-end --export-metrics true

# Notify agents
npx claude-flow hooks notify --message "<message>"
```

#### GitHub Commands
```bash
# Initialize GitHub swarm
npx claude-flow github swarm --repo <owner/repo>

# Enhance PR
npx claude-flow github pr-enhance --pr-number <num>

# Triage issue
npx claude-flow github issue-triage --issue-number <num>

# Code review
npx claude-flow github code-review --pr-number <num>
```

#### Analysis Commands
```bash
# Detect bottlenecks
npx claude-flow analysis bottleneck-detect

# Performance report
npx claude-flow analysis performance-report

# Token usage
npx claude-flow analysis token-usage

# Generate metrics
npx claude-flow analysis metrics
```

#### Optimization Commands
```bash
# Manage cache
npx claude-flow optimization cache-manage --action clear

# Optimize topology
npx claude-flow optimization topology-optimize

# Parallel execution
npx claude-flow optimization parallel-execute --tasks "<tasks>"
```

### MCP Tools (via Claude Code)

**Available MCP Servers:**
- `claude-flow` - Main orchestration server
- `ruv-swarm` - Enhanced swarm coordination

**Key MCP Tools:**
```javascript
// Coordination
mcp__claude-flow__swarm_init { topology: "mesh", maxAgents: 10 }
mcp__claude-flow__agent_spawn { type: "coder", config: {...} }
mcp__claude-flow__task_orchestrate { tasks: [...] }

// Monitoring
mcp__claude-flow__swarm_status {}
mcp__claude-flow__agent_list {}
mcp__claude-flow__task_results { taskId: "all" }

// Memory & Learning
mcp__claude-flow__memory_usage {}
mcp__claude-flow__neural_train { patterns: [...] }
mcp__claude-flow__neural_patterns {}

// GitHub
mcp__claude-flow__github_swarm { repo: "owner/name" }
mcp__claude-flow__pr_enhance { prNumber: 123 }
```

### Helper Scripts

```bash
# Checkpoint management (rollback safety)
.claude/helpers/checkpoint-manager.sh create "Before feature X"
.claude/helpers/checkpoint-manager.sh list
.claude/helpers/checkpoint-manager.sh restore <id>

# GitHub setup
.claude/helpers/github-setup.sh

# Quick start guide
.claude/helpers/quick-start.sh

# MCP setup
.claude/helpers/setup-mcp.sh

# Standard checkpoint hooks
.claude/helpers/standard-checkpoint-hooks.sh
```

---

## Best Practices

### Performance Optimization

#### 1. Concurrent Execution (2.8-4.4x Speedup)

```javascript
// ✅ OPTIMAL: All operations in one message
[Single Message]:
  Task("Agent 1", "Full instructions", "type1")
  Task("Agent 2", "Full instructions", "type2")
  Task("Agent 3", "Full instructions", "type3")
  Task("Agent 4", "Full instructions", "type4")
  TodoWrite { todos: [10+ todos] }
  Write "file1.ts"
  Write "file2.ts"
  Write "file3.ts"
  Bash "npm install express"
  Bash "npm install typescript"
  Bash "mkdir -p src tests docs"

// ❌ SLOW: Multiple messages
Message 1: Task("Agent 1")
Message 2: Task("Agent 2")
Message 3: TodoWrite
Message 4: Write "file1.ts"
// 2.8-4.4x SLOWER!
```

#### 2. Batch Todo Operations

```javascript
// ✅ CORRECT: 5-10+ todos in ONE call
TodoWrite { todos: [
  {content: "Research requirements", status: "in_progress", activeForm: "Researching..."},
  {content: "Design architecture", status: "pending", activeForm: "Designing..."},
  {content: "Implement backend", status: "pending", activeForm: "Implementing backend..."},
  {content: "Implement frontend", status: "pending", activeForm: "Implementing frontend..."},
  {content: "Write unit tests", status: "pending", activeForm: "Writing unit tests..."},
  {content: "Write integration tests", status: "pending", activeForm: "Writing integration tests..."},
  {content: "Code review", status: "pending", activeForm: "Reviewing code..."},
  {content: "Documentation", status: "pending", activeForm: "Writing documentation..."},
  {content: "Performance testing", status: "pending", activeForm: "Testing performance..."},
  {content: "Deploy to staging", status: "pending", activeForm: "Deploying to staging..."}
]}

// ❌ WRONG: Single todo per call
TodoWrite { todos: [{content: "Task 1", status: "pending", activeForm: "Doing task 1..."}] }
// Then later...
TodoWrite { todos: [{content: "Task 2", status: "pending", activeForm: "Doing task 2..."}] }
// Inefficient and breaks coordination!
```

#### 3. Parallel File Operations

```javascript
// ✅ OPTIMAL: All file ops together
[Single Message]:
  Read "package.json"
  Read "tsconfig.json"
  Read "src/index.ts"
  Write "src/newFeature.ts"
  Write "tests/newFeature.test.ts"
  Edit "src/index.ts" (old, new)
  Edit "README.md" (old, new)

// ❌ INEFFICIENT: Sequential file ops
Message 1: Read "package.json"
Message 2: Write "src/newFeature.ts"
Message 3: Edit "src/index.ts"
```

### Code Quality

#### Security Best Practices

```javascript
// ✅ CORRECT: Environment variables
const apiKey = process.env.API_KEY;
const dbPassword = process.env.DB_PASSWORD;

// ❌ NEVER: Hardcoded secrets
const apiKey = "sk-1234567890abcdef"; // NEVER DO THIS!
```

#### Modular Design

```javascript
// ✅ GOOD: Single responsibility, < 500 lines
// userService.ts
export class UserService {
  async createUser(data: UserData): Promise<User> { ... }
  async updateUser(id: string, data: Partial<UserData>): Promise<User> { ... }
  async deleteUser(id: string): Promise<void> { ... }
}

// ❌ BAD: God class, 2000+ lines
// everything.ts
export class Everything {
  // User methods
  // Product methods
  // Order methods
  // Payment methods
  // Notification methods
  // ... thousands of lines
}
```

#### Test-First Development

```javascript
// ✅ TDD: Write tests first
// tests/userService.test.ts
describe('UserService', () => {
  it('should create a new user', async () => {
    const service = new UserService();
    const user = await service.createUser({
      email: 'test@example.com',
      name: 'Test User'
    });
    expect(user).toBeDefined();
    expect(user.email).toBe('test@example.com');
  });
});

// Then implement
// src/userService.ts
export class UserService {
  async createUser(data: UserData): Promise<User> {
    // Implementation
  }
}
```

### Documentation

#### Code Comments

```javascript
// ✅ GOOD: Explain WHY, not WHAT
/**
 * Uses binary search instead of linear search because
 * the array is always sorted and can contain 10,000+ items.
 * Performance: O(log n) vs O(n)
 */
function findUser(id: string): User | null { ... }

// ❌ BAD: States the obvious
// This function finds a user
function findUser(id: string): User | null { ... }
```

#### API Documentation

```javascript
/**
 * Creates a new user account.
 *
 * @param data - User registration data
 * @param data.email - Valid email address (required)
 * @param data.name - Full name (required)
 * @param data.password - Min 8 chars, must include number and special char (required)
 * @returns Newly created user object (excludes password)
 * @throws {ValidationError} If email is already registered
 * @throws {ValidationError} If password doesn't meet requirements
 *
 * @example
 * const user = await createUser({
 *   email: 'john@example.com',
 *   name: 'John Doe',
 *   password: 'SecurePass123!'
 * });
 */
async function createUser(data: UserRegistrationData): Promise<User> { ... }
```

### Error Handling

```javascript
// ✅ GOOD: Specific error handling
try {
  const user = await userService.createUser(data);
  return res.status(201).json(user);
} catch (error) {
  if (error instanceof ValidationError) {
    return res.status(400).json({ error: error.message });
  }
  if (error instanceof DuplicateEmailError) {
    return res.status(409).json({ error: 'Email already registered' });
  }
  // Log unexpected errors
  logger.error('User creation failed:', error);
  return res.status(500).json({ error: 'Internal server error' });
}

// ❌ BAD: Generic error handling
try {
  const user = await userService.createUser(data);
  return res.status(201).json(user);
} catch (error) {
  return res.status(500).json({ error: 'Something went wrong' });
}
```

---

## Quick Reference Card

### Essential Commands

```bash
# SPARC Workflow
npx claude-flow sparc tdd "feature name"
npx claude-flow sparc pipeline "full feature"
npx claude-flow sparc batch spec,arch,tdd "feature"

# Swarm Coordination
npx claude-flow swarm init --topology mesh
npx claude-flow swarm status
npx claude-flow swarm stop

# Hooks (for agents)
npx claude-flow hooks pre-task --description "task"
npx claude-flow hooks post-edit --file "path" --memory-key "key"
npx claude-flow hooks session-end --export-metrics true

# Analysis
npx claude-flow analysis bottleneck-detect
npx claude-flow analysis performance-report

# Git Workflow
git add <files>
git commit -m "message"
git push -u origin <branch>
```

### Critical Reminders

1. ⚡ **1 MESSAGE = ALL OPERATIONS** (2.8-4.4x faster)
2. 📁 **NEVER save to root** (use /src, /tests, /docs)
3. 🤖 **Use Task tool** for agent execution (not just MCP)
4. 📝 **Batch 5-10+ todos** in single TodoWrite call
5. 🔄 **Parallel file ops** (Read, Write, Edit together)
6. 🧪 **Test-first** development (write tests before code)
7. 🔐 **No secrets** in code (use environment variables)
8. 📦 **Files < 500 lines** (modular design)
9. 🔀 **Clear commits** (descriptive messages)
10. 📚 **Document WHY** not WHAT (meaningful comments)

---

## Support & Resources

### Documentation
- **Claude-Flow**: https://github.com/ruvnet/claude-flow
- **Issues**: https://github.com/ruvnet/claude-flow/issues
- **Flow-Nexus Platform**: https://flow-nexus.ruv.io

### Command Documentation
- All commands documented in `.claude/commands/`
- 11 categories, 63 command files
- Total: 1,941 lines of documentation

### Helper Scripts
- Located in `.claude/helpers/`
- Includes checkpoint management, GitHub setup, MCP configuration
- All scripts executable and documented

---

## Version History

- **2025-11-15**: Initial comprehensive CLAUDE.md created
  - Documented current repository state
  - Added complete SPARC workflow guide
  - Included 54 agent types reference
  - Comprehensive best practices and examples

---

**Remember**: *Claude Flow coordinates, Claude Code creates!*
