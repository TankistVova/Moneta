import * as SecureStore from 'expo-secure-store';
import Storage from 'expo-sqlite/kv-store';
import { createVault } from './vault-core';

// Keep the names from the original APK so an in-place update reads its data.
const KEY = 'moneta.vault-key.v1';
const PAYLOAD = 'moneta.encrypted-payload.v1';

export const { openVault, saveVault } = createVault({
  readKey: () => SecureStore.getItemAsync(KEY),
  writeKey: key => SecureStore.setItemAsync(KEY, key),
  readPayload: () => Storage.getItem(PAYLOAD),
  writePayload: payload => Storage.setItem(PAYLOAD, payload),
});
