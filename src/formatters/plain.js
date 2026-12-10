import _ from 'lodash';

const formatValue = (value) => {
  if (_.isPlainObject(value) || Array.isArray(value)) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const iter = (nodes, parentPath) => nodes.flatMap((node) => {
  const path = parentPath === '' ? node.key : `${parentPath}.${node.key}`;

  switch (node.type) {
    case 'nested':
      return iter(node.children, path);
    case 'added':
      return `Property '${path}' was added with value: ${formatValue(node.value)}`;
    case 'removed':
      return `Property '${path}' was removed`;
    case 'changed':
      return `Property '${path}' was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`;
    case 'unchanged':
      return [];
    default:
      throw new Error(`Unknown node type: '${node.type}'`);
  }
});

export default (tree) => iter(tree, '').join('\n');