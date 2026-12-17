// Renders the React app to static HTML and writes it into dist/index.html,
// so search engines and link previews get real content without running JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

const file = path.join(root, 'dist/index.html');
const html = await readFile(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('Prerender failed: empty root element not found in dist/index.html');

await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`));
console.log('Prerendered dist/index.html');
