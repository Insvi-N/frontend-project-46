import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

const pairs = [
  ['json', 'file1.json', 'file2.json'],
  ['yaml', 'file1.yml', 'file2.yml'],
];

test.each(pairs)('stylish diff for %s', (_ext, file1, file2) => {
  const expected = readFixture('expected_stylish.txt');
  expect(genDiff(getFixturePath(file1), getFixturePath(file2))).toEqual(expected);
  expect(genDiff(getFixturePath(file1), getFixturePath(file2), 'stylish')).toEqual(expected);
});

test.each(pairs)('plain diff for %s', (_ext, file1, file2) => {
  const expected = readFixture('expected_plain.txt');
  expect(genDiff(getFixturePath(file1), getFixturePath(file2), 'plain')).toEqual(expected);
});

test.each(pairs)('json diff for %s', (_ext, file1, file2) => {
  const actual = genDiff(getFixturePath(file1), getFixturePath(file2), 'json');
  const expected = JSON.parse(readFixture('expected_json.json'));
  expect(JSON.parse(actual)).toEqual(expected);
});

test('json and yaml can be compared with each other', () => {
  const expected = readFixture('expected_stylish.txt');
  expect(genDiff(getFixturePath('file1.json'), getFixturePath('file2.yml'))).toEqual(expected);
});

test('unsupported file extension throws', () => {
  expect(() => genDiff('file1.txt', 'file2.txt')).toThrow('Unsupported file extension');
});

test('unknown output format throws', () => {
  expect(() => genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'nope'))
    .toThrow("Unknown format: 'nope'");
});