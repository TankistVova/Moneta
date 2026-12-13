const fs = require('node:fs/promises');
const { createHash } = require('node:crypto');
const { Buffer } = require('node:buffer');

async function main() {
  const manifest = JSON.parse(await fs.readFile('release/apk.json', 'utf8'));
  const tag = process.env.GITHUB_REF_NAME;
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version) || tag !== `v${manifest.version}`) {
    throw new Error('Release tag does not match the verified APK version');
  }
  const url = new URL(manifest.apkUrl);
  if (url.protocol !== 'https:' || url.hostname !== 'expo.dev' || !url.pathname.startsWith('/artifacts/eas/')) {
    throw new Error('Expected an official Expo build artifact');
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(300_000) });
  if (!response.ok) throw new Error(`APK download failed: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes[0] !== 0x50 || bytes[1] !== 0x4b) throw new Error('Artifact is not an APK/ZIP');
  if (createHash('sha256').update(bytes).digest('hex') !== manifest.sha256) {
    throw new Error('APK checksum does not match the locally verified build');
  }
  const file = `builds/Moneta-${manifest.version}.apk`;
  await fs.mkdir('builds', { recursive: true });
  await fs.writeFile(file, bytes);
  await fs.appendFile(process.env.GITHUB_OUTPUT, `apk_path=${file}\n`);
  console.log(`Verified ${file} (${bytes.length} bytes)`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
