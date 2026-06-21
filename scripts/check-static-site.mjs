import { access, readFile } from 'node:fs/promises';

const requiredFiles = ['index.html', 'src/main.js', 'src/styles.css'];

for (const file of requiredFiles) {
  await access(file);
}

const html = await readFile('index.html', 'utf8');
const js = await readFile('src/main.js', 'utf8');
const css = await readFile('src/styles.css', 'utf8');

const checks = [
  [html.includes('<div id="app">'), 'index.html must include #app root'],
  [html.includes('/src/main.js'), 'index.html must load src/main.js'],
  [js.includes('BlockForge Launcher'), 'main.js must render launcher title'],
  [js.includes('not an official Minecraft launcher'), 'main.js must include legal disclaimer'],
  [css.includes('.app-shell'), 'styles.css must define app shell styles'],
];

const failed = checks.filter(([passed]) => !passed).map(([, message]) => message);
if (failed.length > 0) {
  console.error(failed.join('\n'));
  process.exit(1);
}

console.log('Static site checks passed.');
