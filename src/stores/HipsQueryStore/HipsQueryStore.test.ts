import {rs} from "@rstest/core";
import axios from "axios";

import {HipsCoord, HipsProjection} from "enums";

import {HipsQueryStore} from "./HipsQueryStore";

const MockLoadRemoteFile = rs.fn();
rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            loadRemoteFile: x => MockLoadRemoteFile(x)
        }
    }
}));

describe("HipsQueryStore", () => {
    const store = HipsQueryStore.Instance;

    it("initializes with default values", () => {
        expect(store.hipsSurvey).toBe("");
        expect(store.size).toEqual({x: NaN, y: NaN});
        expect(store.object).toBe("");
        expect(store.center).toEqual({x: NaN, y: NaN});
        expect(store.fov).toBeNaN();
        expect(store.coordsys).toBe(HipsCoord.Icrs);
        expect(store.projection).toBe(HipsProjection.TAN);
        expect(store.rotationAngle).toBe(0);
        expect(store.isLoading).toBe(false);
    });

    it("sets the HiPS survey to be used", () => {
        store.setHipsSurvey("survey1");
        expect(store.hipsSurvey).toBe("survey1");
    });

    it("sets the image size", () => {
        store.setWidth(100);
        store.setHeight(200);
        expect(store.size).toEqual({x: 100, y: 200});
    });

    it("sets the object name", () => {
        store.setObject("object1");
        expect(store.object).toBe("object1");
    });

    it("sets the center coordinates", () => {
        store.setCenterX(123.45);
        store.setCenterY(67.89);
        expect(store.center).toEqual({x: 123.45, y: 67.89});
    });

    it("sets the field of view", () => {
        store.setFov(1.23);
        expect(store.fov).toBe(1.23);
    });

    it("sets the coordinate system", () => {
        store.setCoordsys(HipsCoord.Galactic);
        expect(store.coordsys).toBe(HipsCoord.Galactic);
    });

    it("sets the projection type", () => {
        store.setProjection(HipsProjection.SIN);
        expect(store.projection).toBe(HipsProjection.SIN);
    });

    it("sets the rotation angle", () => {
        store.setRotationAngle(45);
        expect(store.rotationAngle).toBe(45);
    });

    it("sets the query status", () => {
        store.setIsLoading(true);
        expect(store.isLoading).toBe(true);
    });

    it("resets the parameters", () => {
        store.clear();

        expect(store.hipsSurvey).toBe("");
        expect(store.size).toEqual({x: NaN, y: NaN});
        expect(store.object).toBe("");
        expect(store.center).toEqual({x: NaN, y: NaN});
        expect(store.fov).toBeNaN();
        expect(store.coordsys).toBe(HipsCoord.Icrs);
        expect(store.projection).toBe(HipsProjection.TAN);
        expect(store.rotationAngle).toBe(0);
    });

    it("checks if the parameters are valid", () => {
        expect(store.isValid).toBe(false);

        store.setHipsSurvey("survey1");
        store.setWidth(100);
        store.setHeight(200);
        store.setObject("object1");
        store.setFov(1.23);
        store.setRotationAngle(45);
        store.setIsLoading(false);
        expect(store.isValid).toBe(true);

        store.setObject("");
        expect(store.isValid).toBe(false);

        store.setCenterX(123.45);
        store.setCenterY(67.89);
        expect(store.isValid).toBe(true);

        store.setIsLoading(true);
        expect(store.isValid).toBe(false);
    });

    it("queries by the object name", async () => {
        const message = {
            hips: "survey1",
            width: 100,
            height: 200,
            object: "object1",
            fov: 1.23,
            coordsys: HipsCoord.Icrs,
            projection: HipsProjection.TAN,
            rotationAngle: 45
        };

        store.setObject("object1");
        store.setIsLoading(false);

        await store.queryByObject();
        expect(MockLoadRemoteFile).toHaveBeenCalledWith(message);
    });

    it("queries by the center coordinates", async () => {
        const message = {
            hips: "survey1",
            width: 100,
            height: 200,
            ra: 123.45,
            dec: 67.89,
            fov: 1.23,
            coordsys: HipsCoord.Icrs,
            projection: HipsProjection.TAN,
            rotationAngle: 45
        };

        await store.queryByCenter();
        expect(MockLoadRemoteFile).toHaveBeenCalledWith(message);
    });

    it("saves the fields of the form in a workspace, leaves out the numbers that are not set, and applies them again", () => {
        const saved = new HipsQueryStore();
        saved.setHipsSurvey("CDS/P/DSS2/color");
        saved.setWidth(300);
        saved.setQueryByObject(false);
        saved.setCenterX(83.8);
        saved.setCenterY(-5.4);
        saved.setCoordsys(HipsCoord.Galactic);
        saved.setProjection(HipsProjection.SIN);
        saved.setRotationAngle(30);

        const config = saved.toWorkspaceConfig();
        expect(config).toEqual({survey: "CDS/P/DSS2/color", width: 300, byObject: false, object: "", center: {x: 83.8, y: -5.4}, coordinateSystem: HipsCoord.Galactic, projection: HipsProjection.SIN, rotation: 30});

        const restored = new HipsQueryStore();
        restored.setObject("M42");
        restored.applyWorkspaceConfig(JSON.parse(JSON.stringify(config)));
        expect(restored.toWorkspaceConfig()).toEqual(config);
        expect([restored.size.y, restored.fov, restored.isQueryByObject]).toEqual([NaN, NaN, false]);

        restored.applyWorkspaceConfig({survey: 1, coordinateSystem: "fk4", projection: "XYZ", rotation: "a"} as never);
        expect([restored.hipsSurvey, restored.coordsys, restored.projection, restored.rotationAngle, restored.isQueryByObject]).toEqual(["", HipsCoord.Icrs, HipsProjection.TAN, 0, true]);
    });
});

describe("the list of surveys", () => {
    it("sends encoded addresses, and shows the other lists when one cannot be read", async () => {
        const get = rs.spyOn(axios, "get").mockImplementation(async address => {
            if (address.includes("dataproduct_type=cube")) {
                return {data: ["cube1"]};
            }
            if (address.includes("%7C%7C")) {
                return {data: ["sky1", "sky2"]};
            }
            throw new Error("Request failed with status code 400");
        });
        rs.spyOn(console, "error").mockImplementation(() => {});

        const store = new (HipsQueryStore as any)();
        await store.fetchSurveyList();

        expect(store.surveyList).toEqual([
            {name: "sky1", type: "Sky map"},
            {name: "sky2", type: "Sky map"},
            {name: "cube1", type: "Cube"}
        ]);
        get.mock.calls.forEach(([address]) => expect(address).not.toMatch(/[| ]/));
        rs.restoreAllMocks();
    });
});
