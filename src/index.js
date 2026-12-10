import fs from 'node:fs';
import path from 'node:path';
import _ from 'lodash';
import parse from './parsers.js';

const formats = {
  '.json': 'json',
  '.yml': 'yaml',
  '.yaml': 'yaml',
};

const getFormat = (filepath) => {
  const extension = path.extname(filepath).toLowerCase();
  const format = formats[extension];
  if (!format) {
    throw new Error(`Unsupported file extension: '${extension}'`);
  }
  return format;
};

const readFile = (filepath) => {
  const format = getFormat(filepath);
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return parse(content, format);
};

const buildDiff = (data1, data2) => {
  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)));

  const lines = keys.flatMap((key) => {
    if (!Object.hasOwn(data2, key)) {
      return [`  - ${key}: ${data1[key]}`];
    }
    if (!Object.hasOwn(data1, key)) {
      return [`  + ${key}: ${data2[key]}`];
    }
    if (data1[key] === data2[key]) {
      return [`    ${key}: ${data1[key]}`];
    }
    return [`  - ${key}: ${data1[key]}`, `  + ${key}: ${data2[key]}`];
  });

  return ['{', ...lines, '}'].join('\n');
};

export default (filepath1, filepath2) => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);
  return buildDiff(data1, data2);
};