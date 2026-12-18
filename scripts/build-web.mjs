import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const base = process.env.LAYOVER_BASE_URL ?? '/layover-pocket-fitness';
if (!/^(?:\/[a-zA-Z0-9_-]+)*$/.test(base)) throw new Error('Use an empty or root-relative base path');
const output = 'build/site';
execFileSync('expo', ['export', '--platform', 'web', '--output-dir', '../../' + output, '--max-workers', '3'], {
  cwd: 'apps/mobile', stdio: 'inherit', env: { ...process.env, LAYOVER_BASE_URL: base },
});
const copy = (from, to) => cpSync(from, join(output, to), { recursive: true });
copy('packages/content/icons', 'icons');
const entry = join(output, 'index.html');
const manifest = JSON.parse(readFileSync(join(output, 'app.webmanifest'), 'utf8'));
const head = `
    <title>${manifest.name}</title>
    <meta name="description" content="${manifest.description}">
    <link rel="manifest" href="${base}/app.webmanifest">
    <link rel="icon" href="${base}/icons/layover.svg">
    <link rel="apple-touch-icon" href="${base}/icons/apple-touch-icon.png">
    <meta name="apple-mobile-web-app-title" content="${manifest.short_name}">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="theme-color" content="${manifest.theme_color}">
    <style>body{background:${manifest.background_color}}#root{height:100dvh}</style>
    <script defer src="${base}/register.js"></script>`;
writeFileSync(entry, readFileSync(entry, 'utf8').replace(/<title>.*?<\/title>/, '').replace('</head>', head + '\n</head>'));

// Include lazy chunks, audio, fonts and every atlas. Keep optional design studies outside the app cache.
const assets = readdirSync(output, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name !== 'metadata.json')
  .map(entry => relative(output, join(entry.parentPath, entry.name)).replaceAll('\\', '/')).sort();
const worker = readFileSync('apps/mobile/sw.js', 'utf8');
const hash = createHash('sha256').update(worker);
for (const path of assets) hash.update(path).update(readFileSync(join(output, path)));
writeFileSync(join(output, 'sw.js'), worker.replace('__FILES__', JSON.stringify(assets)).replace('__REVISION__', hash.digest('hex').slice(0, 20)));
copy('design', 'design');
for (const file of ['art', 'fonts', 'exercises.js', 'exercise-sketches.js', 'planner.js']) copy('packages/content/' + file, file);
