// Refreshes ./meridian from github.com/liferay/liferay-meridian (default branch).
// Usage: npm run sync:meridian            (latest)
//        MERIDIAN_REF=some-branch npm run sync:meridian
import {execSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const repo = process.env.MERIDIAN_REPO || 'https://github.com/liferay/liferay-meridian.git';
const ref = process.env.MERIDIAN_REF || '';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'meridian-'));

console.log(`Cloning ${repo}${ref ? ' @ ' + ref : ''}`);
execSync(`git clone --depth 1 ${ref ? `--branch ${ref} ` : ''}${repo} "${tmp}"`, {stdio: 'inherit'});

const ce = path.join(tmp, 'client-extensions');
const dest = path.join(root, 'meridian');
fs.rmSync(dest, {recursive: true, force: true});
fs.mkdirSync(dest, {recursive: true});
fs.cpSync(path.join(ce, 'liferay-meridian-theme-css/src'), path.join(dest, 'theme-css'), {recursive: true});
fs.cpSync(path.join(ce, 'liferay-meridian-theme-spritemap/assets'), path.join(dest, 'icons'), {recursive: true});
fs.cpSync(path.join(ce, 'liferay-meridian-theme-spritemap/buildSpritemap.js'), path.join(dest, 'buildSpritemap.js'));

const sha = execSync('git rev-parse HEAD', {cwd: tmp}).toString().trim();
fs.writeFileSync(path.join(dest, 'SOURCE.md'), `Copied from ${repo} at commit ${sha} on ${new Date().toISOString().slice(0, 10)}.\nDon't edit these files here; change them in the Meridian repo and run \`npm run sync:meridian\`.\n`);
fs.rmSync(tmp, {recursive: true, force: true});
console.log(`Synced Meridian ${sha.slice(0, 7)}`);
