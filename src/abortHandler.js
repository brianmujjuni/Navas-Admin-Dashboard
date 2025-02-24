import customAxios from "./custom-axios";

const AbortHandler = {
    abortController: new AbortController(),

    abortHttpRequest(){
        this.abortController.abort();
        this.abortController = new AbortController();
        customAxios.defaults.signal = this.abortController.signal
    },
};

export default AbortHandler;