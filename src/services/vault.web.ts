import { createVault } from './vault-core';

const KEY = 'moneta.web-demo-key.v1';
const PAYLOAD = 'moneta.web-demo-payload.v1';

export const { openVault, saveVault } = createVault({
  readKey: async () => globalThis.localStorage.getItem(KEY),
  writeKey: async key => globalThis.localStorage.setItem(KEY, key),
  readPayload: async () => globalThis.localStorage.getItem(PAYLOAD),
  writePayload: async payload => globalThis.localStorage.setItem(PAYLOAD, payload),
});
