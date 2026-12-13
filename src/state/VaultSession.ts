import type { AESEncryptionKey } from 'expo-crypto';
import type { VaultData } from '../domain/types';

type Vault = {
  openVault(): Promise<{ key: AESEncryptionKey; data: VaultData | null }>;
  saveVault(key: AESEncryptionKey, data: VaultData): Promise<void>;
};

export class VaultSession {
  private key: AESEncryptionKey | null = null;
  private data: VaultData | null = null;
  private queue: Promise<void> = Promise.resolve();
  private generation = 0;

  constructor(private vault: Vault, private publish: (data: VaultData | null) => void) {}

  lock() {
    this.generation++;
    this.key = null;
    this.data = null;
    this.publish(null);
  }

  async open() {
    const generation = this.generation;
    await this.queue;
    const opened = await this.vault.openVault();
    const data = opened.data ?? { transactions: [], budgets: [] };
    if (generation !== this.generation) throw new Error('Vault session changed');
    this.key = opened.key;
    this.data = data;
    this.publish(data);
  }

  mutate(update: (data: VaultData) => VaultData): Promise<void> {
    const key = this.key;
    const generation = this.generation;
    if (!key || !this.data) return Promise.reject(new Error('Vault is locked'));
    const write = this.queue.then(async () => {
      if (generation !== this.generation || !this.data) throw new Error('Vault is locked');
      const next = update(this.data);
      await this.vault.saveVault(key, next);
      // Confirm changes only after storage succeeds. An in-flight write may
      // finish while locked; it must not repopulate the locked UI.
      if (generation === this.generation) {
        this.data = next;
        this.publish(next);
      }
    });
    // A failed write does not break subsequent actions or discard valid state.
    this.queue = write.catch(() => {});
    return write;
  }
}
