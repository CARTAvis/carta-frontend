import {rs} from "@rstest/core";

import * as FreqModel from "models/Freq/Freq" with {rstest: "importActual"};

// Load only the Freq model, not every model.
rs.mock("models", () => FreqModel);

import {FrequencyUnit} from "enums/spectral";

import {RestFreqStore} from "./RestFreqStore";

describe("RestFreqStore", () => {
    test.each([0, -5, NaN])("treats the rest frequency %s as invalid, so that it is not used or saved", value => {
        const store = new RestFreqStore(1.4e9);
        store.setCustomVal(value);

        expect(store.isInvalidInput).toBe(true);
        expect(store.restFreqInHz).toBeUndefined();
    });

    test("uses a positive rest frequency", () => {
        const store = new RestFreqStore(1.4e9);
        store.setCustomVal(115);
        store.setCustomUnit(FrequencyUnit.GHZ);

        expect(store.isInvalidInput).toBe(false);
        expect(store.restFreqInHz).toBe(115e9);
    });
});
