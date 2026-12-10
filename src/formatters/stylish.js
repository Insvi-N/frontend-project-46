import _ from 'lodash';

const INDENT_SIZE = 4;
const LEFT_SHIFT = 2;

const signIndent = (depth) => ' '.repeat(depth * INDENT_SIZE - LEFT_SHIFT);
const bracketIndent = (depth) => ' '.repeat((depth - 1) * INDENT_SIZE);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return String(value);
  }
  const lines = Object.entries(value).map(
    ([key, val]) => `${signIndent(depth)}  ${key}: ${stringify(val, depth + 1)}`,
  );
  return ['{', ...lines, `${bracketIndent(depth)}}`].join('\n');
};

const iter = (nodes, depth) => {
  const lines = nodes.flatMap((node) => {
    const line = (sign, value) => `${signIndent(depth)}${sign} ${node.key}: ${stringify(value, depth + 1)}`;

    switch (node.type) {
      case 'nested':
        return `${signIndent(depth)}  ${node.key}: ${iter(node.children, depth + 1)}`;
      case 'added':
        return line('+', node.value);
      case 'removed':
        return line('-', node.value);
      case 'unchanged':
        return line(' ', node.value);
      case 'changed':
        return [line('-', node.oldValue), line('+', node.newValue)];
      default:
        throw new Error(`Unknown node type: '${node.type}'`);
    }
  });
  return ['{', ...lines, `${bracketIndent(depth)}}`].join('\n');
};

export default (tree) => iter(tree, 1);