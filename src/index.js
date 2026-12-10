import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';

const readFile = (filepath) => {
  const fullPath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  return parse(content, path.extname(fullPath));
};

export default (filepath1, filepath2) => {
  const data1 = readFile(filepath1);
  const data2 = readFile(filepath2);

  console.log(data1, data2); // временная проверка, потом удалим
  return '';
};