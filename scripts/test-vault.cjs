/* global __dirname */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');
const { test } = require('node:test');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');

// Every runtime has a fresh module cache and JS context, as after a restart.
// Execute the installed Expo AES implementation using real Web Crypto. Only
// platform storage and Expo's module registration are substituted.
function runtime(platform, disk = new Map(), faults = {}) {
  const context = vm.createContext({ console, crypto: webcrypto, Uint8Array, ArrayBuffer,
    TextEncoder, TextDecoder, atob, btoa, setTimeout, clearTimeout });
  const cache = new Map();
  const get = key => {
    if (faults.read) throw new Error('Storage unavailable');
    return disk.get(key) ?? null;
  };
  const set = (key, value) => {
    if (faults.write) throw new Error('Storage full');
    disk.set(key, value);
  };
  context.localStorage = { getItem: get, setItem: set };
  const storage = { getItem: async key => get(key), setItem: async (key, value) => set(key, value) };
  const cryptoPath = path.join(root, 'node_modules/expo-crypto/src/aes/index.ts');
  function load(file) {
    file = path.resolve(file);
    if (cache.has(file)) return cache.get(file).exports;
    const module = { exports: {} };
    cache.set(file, module);
    function requireLocal(name) {
      if (name === 'expo-crypto') return load(cryptoPath);
      if (name === 'expo') return { NativeModule: class {}, registerWebModule: Module => new Module() };
      if (name === 'expo-modules-core') return { CodedError: class extends Error {
        constructor(code, message) { super(message); this.code = code; }
      } };
      if (name === 'expo-secure-store') return { getItemAsync: storage.getItem, setItemAsync: storage.setItem };
      if (name === 'expo-sqlite/kv-store') return storage;
      if (!name.startsWith('.')) throw new Error('Unexpected import: ' + name);
      const base = path.resolve(path.dirname(file), name);
      const candidates = base.includes('expo-crypto') || platform === 'web'
        ? [base + '.web.ts', base + '.ts', base + '.js']
        : [base + '.ts', base + '.js'];
      const found = candidates.find(p => fs.existsSync(p));
      if (!found) throw new Error('Cannot resolve ' + name);
      const exports = load(found);
      // Reproduce the stricter Android native boundary from SDK 57.
      if (platform === 'android' && name === './ExpoCryptoAES' && !exports.checked) {
        const sealed = exports.default.SealedData;
        const original = sealed.fromCombined;
        sealed.fromCombined = function(bytes, config) {
          assert.ok(bytes instanceof Uint8Array, 'Android fromCombined requires bytes');
          return original.call(this, bytes, config);
        };
        exports.checked = true;
      }
      return exports;
    }
    const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
        esModuleInterop: true, ignoreDeprecations: '6.0' }, fileName: file,
    }).outputText;
    const execute = vm.runInContext('(function(require,module,exports){\n' + source + '\n})', context, { filename: file });
    execute(requireLocal, module, module.exports);
    return module.exports;
  }
  const vault = load(path.join(root, 'src/services/vault' + (platform === 'web' ? '.web' : '') + '.ts'));
  const { VaultSession } = load(path.join(root, 'src/state/VaultSession.ts'));
  return { vault, VaultSession, disk };
}
const transaction = { id: 'user-1', type: 'expense', amount: 125.50,
  category: 'products', note: 'Покупки: молоко и хлеб 🥛', date: '2026-12-13' };
const data = { transactions: [transaction], budgets: [{ category: 'products', limit: 5000 }] };
const plain = value => JSON.parse(JSON.stringify(value));

for (const platform of ['android', 'web']) {
  test(platform + ': encrypted records and budgets survive a fresh process', async () => {
    const first = runtime(platform);
    const { key } = await first.vault.openVault();
    await first.vault.saveVault(key, data);
    assert.ok([...first.disk.values()].every(value => !value.includes('Покупки')));
    const reopened = await runtime(platform, first.disk).vault.openVault();
    assert.deepEqual(plain(reopened.data), data);
    reopened.data.transactions[0].amount = 999.99;
    await runtime(platform, first.disk).vault.saveVault(reopened.key, reopened.data);
    assert.equal((await runtime(platform, first.disk).vault.openVault()).data.transactions[0].amount, 999.99);
  });
  test(platform + ': unreadable payload and missing key never reset storage', async () => {
    const first = runtime(platform);
    const { key } = await first.vault.openVault();
    await first.vault.saveVault(key, data);
    const payloadKey = [...first.disk.keys()].find(k => k.includes('payload'));
    const keyKey = [...first.disk.keys()].find(k => k.includes('key'));
    const original = first.disk.get(payloadKey);
    first.disk.set(payloadKey, 'corrupt base64!');
    let before = [...first.disk];
    await assert.rejects(() => runtime(platform, first.disk).vault.openVault());
    assert.deepEqual([...first.disk], before);
    first.disk.set(payloadKey, original);
    first.disk.delete(keyKey);
    before = [...first.disk];
    await assert.rejects(() => runtime(platform, first.disk).vault.openVault(), /key unavailable/);
    assert.deepEqual([...first.disk], before);
  });
  test(platform + ': I/O errors preserve the confirmed data and key', async () => {
    const faults = {};
    const first = runtime(platform, new Map(), faults);
    const { key } = await first.vault.openVault();
    await first.vault.saveVault(key, data);
    const before = [...first.disk];
    faults.read = true;
    await assert.rejects(() => first.vault.openVault(), /Storage unavailable/);
    assert.deepEqual([...first.disk], before);
    faults.read = false;
    faults.write = true;
    await assert.rejects(() => first.vault.saveVault(key, { transactions: [], budgets: [] }), /Storage full/);
    assert.deepEqual([...first.disk], before);
  });
  test(platform + ': queued writes, failed writes, deletion and restart', async () => {
    const faults = {};
    const first = runtime(platform, new Map(), faults);
    let visible;
    const session = new first.VaultSession(first.vault, state => { visible = state; });
    await session.open();
    await Promise.all([
      session.mutate(current => ({ ...current, transactions: [transaction] })),
      session.mutate(current => ({ ...current, budgets: data.budgets })),
    ]);
    assert.deepEqual(plain(visible), data);
    faults.write = true;
    await assert.rejects(() => session.mutate(current => ({ ...current, transactions: [] })));
    assert.deepEqual(plain(visible), data);
    faults.write = false;
    await session.mutate(current => ({ ...current, budgets: [{ category: 'products', limit: 6000 }] }));
    session.lock();
    assert.equal(visible, null);
    await session.open();
    assert.equal(visible.transactions.length, 1);
    assert.equal(visible.budgets[0].limit, 6000);
    await session.mutate(current => ({ ...current, transactions: [] }));
    const restarted = await runtime(platform, first.disk).vault.openVault();
    assert.equal(restarted.data.transactions.length, 0);
    assert.equal(restarted.data.budgets[0].limit, 6000);
  });
}

test('lock during an in-flight write: reopen waits and does not lose the saved record', async () => {
  const first = runtime('android');
  let release, entered;
  const started = new Promise(resolve => { entered = resolve; });
  const blocked = new Promise(resolve => { release = resolve; });
  let visible;
  const session = new first.VaultSession({ ...first.vault,
    saveVault: async (key, value) => { entered(); await blocked; await first.vault.saveVault(key, value); },
  }, state => { visible = state; });
  await session.open();
  const write = session.mutate(() => data);
  await started;
  session.lock();
  const reopen = session.open();
  assert.equal(visible, null);
  release();
  await write;
  await reopen;
  assert.deepEqual(plain(visible), data);
});
