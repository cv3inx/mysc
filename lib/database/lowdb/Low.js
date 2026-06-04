import { MissingAdapterError } from "./MissingAdapterError.js";
class Low {
  constructor(adapter) {
    this.data = null;
    if (adapter) {
      this.adapter = adapter;
    } else {
      throw new MissingAdapterError();
    }
  }
  async read() {
    this.data = await this.adapter.read();
  }
  async write() {
    if (this.data) {
      await this.adapter.write(this.data);
    }
  }
}
const __default_20 = {
  Low,
};
export default __default_20;
export { Low };
