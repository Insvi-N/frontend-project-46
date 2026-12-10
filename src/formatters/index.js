import stylish from './stylish.js';
import plain from './plain.js';

const formatters = {
  stylish,
  plain,
};

export default (tree, formatName) => {
  const format = formatters[formatName];
  if (!format) {
    throw new Error(`Unknown format: '${formatName}'`);
  }
  return format(tree);
};