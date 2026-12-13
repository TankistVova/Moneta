import { AESEncryptionKey, AESSealedData, aesDecryptAsync, aesEncryptAsync } from 'expo-crypto';
import type { VaultData } from '../domain/types';

export interface VaultStorage {
  readKey(): Promise<string | null>;
  writeKey(key: string): Promise<void>;
  readPayload(): Promise<string | null>;
  writePayload(payload: string): Promise<void>;
}

function isVaultData(value: unknown): value is VaultData {
  if (!value || typeof value !== 'object') return false;
  const data = value as VaultData;
  return Array.isArray(data.transactions) && Array.isArray(data.budgets)
    && data.transactions.every(t => t && typeof t.id === 'string'
      && (t.type === 'income' || t.type === 'expense')
      && Number.isFinite(t.amount) && t.amount > 0
      && typeof t.category === 'string' && typeof t.note === 'string'
      && typeof t.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t.date))
    && data.budgets.every(b => b && typeof b.category === 'string'
      && Number.isFinite(b.limit) && b.limit >= 0);
}

export function createVault(storage: VaultStorage) {
  async function decode(payload: string, key: AESEncryptionKey): Promise<VaultData> {
    // SDK 57's Android fromCombined implementation expects bytes, even though
    // its TypeScript API also accepts a Base64 string. Decode explicitly.
    const bytes = Uint8Array.from(atob(payload), char => char.charCodeAt(0));
    const sealed = AESSealedData.fromCombined(bytes);
    const plaintext = await aesDecryptAsync(sealed, key);
    const data: unknown = JSON.parse(new TextDecoder().decode(plaintext));
    if (!isVaultData(data)) throw new Error('Unsupported vault format; data preserved');
    return data;
  }

  async function openVault() {
    const payload = await storage.readPayload();
    const encodedKey = await storage.readKey();
    if (payload !== null && encodedKey === null) {
      throw new Error('Vault key unavailable; data preserved');
    }
    let key: AESEncryptionKey;
    if (encodedKey !== null) {
      key = await AESEncryptionKey.import(encodedKey, 'hex');
    } else {
      key = await AESEncryptionKey.generate(256);
      await storage.writeKey(await key.encoded('hex'));
    }
    // A read/decrypt failure must never rotate the key or replace the payload.
    return { key, data: payload !== null ? await decode(payload, key) : null };
  }

  async function saveVault(key: AESEncryptionKey, data: VaultData) {
    if (!isVaultData(data)) throw new Error('Invalid vault data');
    const sealed = await aesEncryptAsync(new TextEncoder().encode(JSON.stringify(data)), key);
    await storage.writePayload(await sealed.combined('base64'));
  }

  return { openVault, saveVault };
}
