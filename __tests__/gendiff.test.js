import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8');

test.each([
  ['json', 'file1.json', 'file2.json'],
  ['yaml', 'file1.yml', 'file2.yml'],
])('flat %s diff', (_format, file1, file2) => {
  const expected = readFixture('expected_flat.txt').trim();
  const actual = genDiff(getFixturePath(file1), getFixturePath(file2));
  expect(actual).toEqual(expected);
});

test('json and yaml can be compared with each other', () => {
  const expected = readFixture('expected_flat.txt').trim();
  const actual = genDiff(getFixturePath('file1.json'), getFixturePath('file2.yml'));
  expect(actual).toEqual(expected);
});

test('unsupported extension throws', () => {
  expect(() => genDiff('file1.txt', 'file2.txt')).toThrow('Unsupported file extension');
});