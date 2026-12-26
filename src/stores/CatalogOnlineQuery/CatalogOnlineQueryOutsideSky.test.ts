import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {configure, runInAction} from "mobx";

import {CatalogDatabase} from "enums";
import {CatalogApiService} from "services";
import {AppStore, CatalogOnlineQueryConfigStore, CatalogOnlineQueryStore} from "stores";
import {type FrameStore} from "stores/Frame";

configure({safeDescriptors: false});

describe("an online catalog query around a point outside the sky", () => {
    const bad = {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE};
    const frame = {wcsInfo: 1, dirX: 1, dirY: 2, isXY: true, isYX: false, center: {x: 1, y: 2}, cursorInfo: {posImageSpace: {x: 1, y: 2}}};
    let store: CatalogOnlineQueryConfigStore;

    beforeEach(() => {
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number) => (Math.hypot(x, y) < 10 ? {x, y} : bad));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => (x === bad.x ? {x: "<bad>", y: "<bad>"} : {x: `${x}`, y: `${y}`}));
        store = CatalogOnlineQueryConfigStore.Instance;
        rs.spyOn(store, "activeFrame", "get").mockReturnValue(frame as unknown as FrameStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => (AppStore.Instance.isCursorFrozen = false));
    });

    test("has no center in degrees", () => {
        expect(store.convertToDeg({x: 11, y: 0})).toEqual({x: undefined, y: undefined});
        expect(store.convertToDeg({x: 1, y: 2})).toEqual({x: "1", y: "2"});
    });

    test("is not sent to VizieR", async () => {
        const query = rs.spyOn(CatalogApiService.Instance, "queryVizierTableName").mockResolvedValue(new Map());
        store.updateCenterPixelCoord({x: 11, y: 0});
        store.setCatalogDB(CatalogDatabase.VIZIER);
        await CatalogOnlineQueryStore.Instance.queryCatalogs();
        expect(query).not.toHaveBeenCalled();
        expect(CatalogOnlineQueryStore.Instance.resultSize).toBe(0);
    });

    test("does not take a frozen cursor that has no position in the image", () => {
        store.updateCenterPixelCoord({x: 1, y: 2});
        frame.cursorInfo.posImageSpace = bad;
        runInAction(() => (AppStore.Instance.isCursorFrozen = true));
        expect(store.centerPixelCoordAsPoint2D).toEqual({x: 1, y: 2});
    });
});
