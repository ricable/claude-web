/**
 * Base abstract class for sandbox providers
 */

import { SandboxProvider, SandboxInstance, SandboxConfig } from '../types.js';

export abstract class BaseSandboxProvider implements SandboxProvider {
  abstract name: string;
  protected isInitialized = false;

  abstract initialize(): Promise<void>;
  abstract createSandbox(config: SandboxConfig): Promise<SandboxInstance>;
  abstract cleanup(): Promise<void>;

  protected ensureInitialized(): void {
    if (!this.isInitialized) {
      throw new Error(`${this.name} provider not initialized. Call initialize() first.`);
    }
  }
}
