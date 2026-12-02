import { readFileSync } from 'node:fs';
import { entry } from './line.ts';

const bytes = readFileSync('/output/entry.txt');
const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
const characterCount = [...text].length;

if (characterCount < 1 || characterCount > 200) {
  throw new Error(`Entry must be 1-200 characters; got ${characterCount}.`);
}
if (/[\r\n]/u.test(text)) {
  throw new Error('Entry must not contain newline characters.');
}
if (text.trim().length === 0) {
  throw new Error('Entry must not be only whitespace.');
}
if (text !== entry) {
  throw new Error('Entry does not match the entry constant.');
}

console.log(`Verified /output/entry.txt (${bytes.length} bytes, ${characterCount} characters).`);
