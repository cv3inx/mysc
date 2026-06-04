class Memory {
  constructor() {
    this.data = null;
  }
  read() {
    return Promise.resolve(this.data);
  }
  write(obj) {
    this.data = obj;
    return Promise.resolve();
  }
}
const __default_36 = {
  Memory,
};
export default __default_36;
export { Memory };
