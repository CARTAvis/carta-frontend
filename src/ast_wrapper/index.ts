import init from "starlink-ast";

export * from "./wrapper";

/** Every other function fails until this has resolved. */
const READY: Promise<void> = init();

export {READY as onReady};
