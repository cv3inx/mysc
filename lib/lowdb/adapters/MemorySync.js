class MemorySync {
  constructor() {
    this.data = null;
  }
  read() {
    return this.data || null;
  }
  write(obj) {
    this.data = obj;
  }
}
const __default_35 = {
  MemorySync,
};
export default __default_35;
export { MemorySync };
