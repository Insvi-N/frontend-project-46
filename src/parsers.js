const parsers = {
  '.json': JSON.parse,
};

export default (content, extension) => {
  const parse = parsers[extension];
  if (!parse) {
    throw new Error(`Unsupported file format: ${extension}`);
  }
  return parse(content);
};