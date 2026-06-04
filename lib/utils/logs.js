let stdouts = [];
// state object replaces the former mutable `module.exports` (CJS) surface
const _logsApi = { isModified: false };
export default (maxLength = 200) => {
  let oldWrite = process.stdout.write.bind(process.stdout);
  _logsApi.disable = () => {
    _logsApi.isModified = false;
    return (process.stdout.write = oldWrite);
  };
  process.stdout.write = (chunk, encoding, callback) => {
    stdouts.push(Buffer.from(chunk, encoding));
    oldWrite(chunk, encoding, callback);
    if (stdouts.length > maxLength) stdouts.shift();
  };
  _logsApi.isModified = true;
  return _logsApi;
};
export const isModified = false;
export const logs = () => Buffer.concat(stdouts);
