import stylish from './stylish.js';

const formatters = {
  stylish,
};

export default (tree, formatName) => {
  const format = formatters[formatName];
  if (!format) {
    throw new Error(`Unknown format: '${formatName}'`);
  }
  return format(tree);
};