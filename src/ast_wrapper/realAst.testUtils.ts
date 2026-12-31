import {afterAll, beforeAll, type Mock, rs} from "@rstest/core";
import * as MockedAST from "ast_wrapper";
import {toNative} from "starlink-ast";

import {loadAst, readCards} from "./readCards.testUtils";
import * as AST from "./wrapper";

/** Gives the mock of AST the real functions, for the tests of a file or of a `describe`. */
export function useRealAst() {
    const names = Object.keys(AST).filter(name => typeof AST[name] === "function" && rs.isMockFunction(MockedAST[name]));

    beforeAll(() => {
        loadAst();
        names.forEach(name => (MockedAST[name] as Mock).mockImplementation(AST[name]));
    });

    afterAll(() => names.forEach(name => (MockedAST[name] as Mock).mockReset()));
}

/** The coordinates of an image as the backend sends them. The reference pixels of the cards start at 1. */
export function nativeFrameSetOf(cards: string[]): string {
    const frameSet = readCards(cards)!;
    try {
        return toNative(frameSet);
    } finally {
        frameSet.free();
    }
}
