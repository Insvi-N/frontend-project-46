import { load } from 'js-yaml';

const parsers = {
  json: JSON.parse,
  yaml: load,
};

export default (content, format) => {
  const parse = parsers[format];
  if (!parse) {
    throw new Error(`Unsupported format: '${format}'`);
  }
  return parse(content);
};