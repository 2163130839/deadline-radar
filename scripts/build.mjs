import { cp, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const outputDirectory = resolve(projectRoot, 'dist');
const publicFiles = ['index.html', 'styles.css', 'app.js', 'logic.js'];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await Promise.all(publicFiles.map((file) => cp(resolve(projectRoot, file), resolve(outputDirectory, file))));

console.log(`Prepared ${publicFiles.length} static assets in dist/.`);
