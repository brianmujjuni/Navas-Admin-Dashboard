import customAxios from "./custom-axios";

const AbortHandler = {
  abortController: new AbortController(),

  abortHttpRequests() {
    this.abortController.abort();
    this.abortController = new AbortController();
    customAxios.defaults.signal = this.abortController.signal;
  },
};

export default AbortHandler;