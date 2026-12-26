import {rs} from "@rstest/core";

const {DATABASE} = rs.hoisted(() => {
    // The parts of IndexedDB that the service uses, with the rule that a key can only be added once.
    const records = new Map<number, any>();
    const store = {
        add: async (entry: any) => {
            if (records.has(entry.timestamp)) {
                throw new Error("ConstraintError: Key already exists in the object store.");
            }
            records.set(entry.timestamp, {...entry});
        },
        clear: async () => records.clear(),
        count: async () => records.size,
        delete: async (key: number) => records.delete(key),
        getAll: async () => [...records.values()],
        getKey: async (key: number) => (records.has(key) ? key : undefined),
        openCursor: async () => {
            const keys = [...records.keys()].sort((a, b) => a - b);
            const cursor = {
                key: keys.shift(),
                continue: async () => {
                    cursor.key = keys.shift();
                    return cursor;
                }
            };
            return cursor;
        }
    };
    // Transactions that write run one after another.
    let lastWrite: Promise<unknown> = Promise.resolve();
    const transaction = () => {
        const start = lastWrite;
        const pending: Promise<unknown>[] = [];
        const wait =
            (method: any) =>
            (...args: any[]) => {
                const result = start.then(() => method(...args));
                pending.push(result);
                return result;
            };
        const waitingStore = Object.fromEntries(Object.entries(store).map(([name, method]) => [name, wait(method)]));
        // A transaction ends when it has no more requests.
        const done = (async () => {
            await start;
            for (let idle = 0; idle < 10; idle++) {
                await Promise.resolve();
            }
            await Promise.all(pending);
            for (let idle = 0; idle < 10; idle++) {
                await Promise.resolve();
            }
            await Promise.all(pending);
        })();
        lastWrite = done.catch(() => undefined);
        return {store: waitingStore, done};
    };
    const forward = (name: keyof typeof store) => (_storeName: string, value?: any) => (store[name] as any)(value);
    return {DATABASE: {records, transaction, add: forward("add"), clear: forward("clear"), count: forward("count"), getAll: forward("getAll")}};
});
rs.mock("idb", () => ({openDB: async () => DATABASE}));

import {TelemetryAction, TelemetryMode} from "enums";
// The services and the stores import each other. The stores have to load first.
import {PreferenceStore} from "stores";

import {TelemetryService} from "./TelemetryService";

describe("TelemetryService entries", () => {
    const service = TelemetryService.Instance as any;
    const storedActions = () => [...DATABASE.records.values()].map(entry => entry.action);

    beforeEach(() => {
        DATABASE.records.clear();
        service.uuid = "test";
        rs.spyOn(PreferenceStore, "Instance", "get").mockReturnValue({hasTelemetryConsentShown: true, telemetryUuid: "test", telemetryMode: TelemetryMode.Usage} as unknown as PreferenceStore);
        rs.useFakeTimers({toFake: ["Date"]});
        rs.setSystemTime(1000);
    });

    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    test("keeps every entry that is added in the same millisecond", async () => {
        await Promise.all([1, 2, 3].map(id => service.addTelemetryEntry(TelemetryAction.FileClose, {id})));

        expect([...DATABASE.records.values()].map(entry => entry.details.id)).toEqual([1, 2, 3]);
    });

    test("keeps an entry that is added during a submission for the next one", async () => {
        await service.addTelemetryEntry(TelemetryAction.FileOpen);
        const post = rs.spyOn(service.axiosInstance, "post").mockImplementation(async () => {
            await service.addTelemetryEntry(TelemetryAction.FileClose);
            return {status: 200};
        });

        await service.flushTelemetry();

        expect((post.mock.calls[0][1] as any[]).map(entry => entry.action)).toEqual([TelemetryAction.FileOpen]);
        expect(storedActions()).toEqual([TelemetryAction.FileClose]);
    });

    test("limits concurrent inserts to the newest 1000 entries", async () => {
        for (let timestamp = 0; timestamp < 999; timestamp++) {
            DATABASE.records.set(timestamp, {id: String(timestamp), timestamp});
        }

        await Promise.all([1, 2, 3].map(id => service.addFileCloseEntry(id)));

        expect(DATABASE.records.size).toBe(1000);
        expect([...DATABASE.records.keys()].slice(0, 2)).toEqual([2, 3]);
        expect([...DATABASE.records.values()].slice(-3).map(entry => entry.details.id)).toEqual([1, 2, 3]);
    });

    test("removes the oldest entries when there are too many", async () => {
        for (let timestamp = 0; timestamp < 1000; timestamp++) {
            DATABASE.records.set(timestamp, {id: `${timestamp}`, timestamp});
        }

        await service.addTelemetryEntry(TelemetryAction.FileOpen);

        expect(DATABASE.records.size).toBe(1000);
        expect(DATABASE.records.has(0)).toBe(false);
        expect(storedActions()).toContain(TelemetryAction.FileOpen);
    });
});
