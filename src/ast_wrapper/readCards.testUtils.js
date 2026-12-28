import {readFileSync} from "node:fs";
import {FitsChan, initSync} from "starlink-ast";

/** Loads AST in a test. The browser gets the file from the server. */
export function loadAst() {
    initSync(readFileSync("node_modules/starlink-ast/dist/wasm/ast_js_bg.wasm"));
}

/** Makes a frame set from header cards, as the backend does. Its pixels start at 1. */
export function readCards(cards) {
    const fitsChan = new FitsChan("DefB1950=0");
    try {
        cards.forEach(card => fitsChan.putFits(card, true));
        fitsChan.clear("Card");
        return fitsChan.read();
    } finally {
        fitsChan.free();
    }
}
