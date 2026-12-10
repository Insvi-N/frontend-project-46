import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildTree from './buildTree.js';
import format from './formatters/index.js';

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

export default (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);
  const tree = buildTree(data1, data2);
  return format(tree, formatName);
};