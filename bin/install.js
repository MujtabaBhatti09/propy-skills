#!/usr/bin/env node
// npx propy-skills [--dir .claude/skills] [names...]
// Copies propy skills into your project's skills folder (default: .claude/skills).
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'skills');
const args = process.argv.slice(2);
let dir = '.claude/skills';
const i = args.indexOf('--dir');
if (i >= 0) { dir = args[i + 1]; args.splice(i, 2); }
if (args.includes('--help')) {
  console.log('Usage: npx propy-skills [--dir .claude/skills] [skill names...]\nSkills: ' + fs.readdirSync(src).join(', '));
  process.exit(0);
}
const all = fs.readdirSync(src);
const pick = args.length ? args : all;
const bad = pick.filter(n => !all.includes(n));
if (bad.length) { console.error('Unknown skill(s): ' + bad.join(', ') + '\nAvailable: ' + all.join(', ')); process.exit(1); }
for (const n of pick) {
  const out = path.resolve(dir, n);
  fs.mkdirSync(out, { recursive: true });
  fs.copyFileSync(path.join(src, n, 'SKILL.md'), path.join(out, 'SKILL.md'));
}
console.log(`Installed ${pick.length} skill(s) into ${dir}: ${pick.join(', ')}`);
