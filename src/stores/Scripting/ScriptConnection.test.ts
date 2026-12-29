import {rs} from "@rstest/core";
import {makeObservable, observable} from "mobx";

import {type AppStore, LogStore} from "stores";

import {ScriptConnection, textOfAction} from "./ScriptConnection";
import {ScriptingJob} from "./ScriptingJob";

class TestJob extends ScriptingJob {
    readonly settings = {};
    readonly progress = 0;

    get result(): unknown {
        return null;
    }

    constructor() {
        super(1, "moment");
    }

    cancel() {
        this.end("cancelled");
    }
}

describe("the sign for scripts", () => {
    const minute = 60 * 1000;

    function createConnection() {
        const session = makeObservable({jobs: [] as ScriptingJob[]}, {jobs: observable.ref});
        const connection = new ScriptConnection({} as AppStore, () => session.jobs);
        const send = (name: string, isReading = false, parameters = "[]") => connection.noteRequest(name, "activeFrame", parameters, isReading);
        return {connection, session, send};
    }

    const logged = () => LogStore.Instance.logEntries.filter(entry => entry.tags.includes("script")).map(entry => entry.message);

    beforeEach(() => {
        LogStore.Instance.clearLog();
        rs.useFakeTimers();
    });

    afterEach(() => rs.useRealTimers());

    test("is there from the first request until 10 minutes after the last one", () => {
        const {connection, send} = createConnection();
        expect(connection.isShown).toBe(false);
        send("fetchParameter", true);
        expect([connection.isShown, connection.isWorking]).toEqual([true, true]);
        rs.advanceTimersByTime(3000);
        expect([connection.isShown, connection.isWorking]).toEqual([true, false]);
        rs.advanceTimersByTime(9 * minute);
        // A script that waits is connected, but does not work.
        send("getChanges", true);
        expect(connection.isWorking).toBe(false);
        rs.advanceTimersByTime(9 * minute);
        expect(connection.isShown).toBe(true);
        rs.advanceTimersByTime(minute);
        expect(connection.isShown).toBe(false);
    });

    test("a job works until its end", () => {
        const {connection, session} = createConnection();
        const job = new TestJob();
        session.jobs = [job];
        expect(connection.isWorking).toBe(true);
        job.end("done");
        expect(connection.isWorking).toBe(false);
    });

    test("lists the last actions in words, repeated ones once, and logs the exact requests", () => {
        const {connection, send} = createConnection();
        send("addRegionAsync", false, '[4,[{"x":1,"y":2}],0,"a"]');
        send("fetchParameter", true);
        send("setImageRatio");
        send("setChannel", false, "[1]");
        send("setChannel", false, "[2]");
        send("setInverted");
        send("setSomethingNew");
        expect(connection.actions.map(({text, count}) => [text, count])).toEqual([
            ["Changed a setting", 1],
            ["Changed a color map", 1],
            ["Changed the channel", 2],
            ["Added a region", 1]
        ]);
        expect(logged()).toEqual([
            'Script: activeFrame.addRegionAsync(4,[{"x":1,"y":2}],0,"a")',
            "Script: activeFrame.setChannel(1)",
            "Script: activeFrame.setChannel(2)",
            "Script: activeFrame.setInverted()",
            "Script: activeFrame.setSomethingNew()"
        ]);
        ["setZoom", "startMoments", "selectRegions", "setPreference"].forEach(name => send(name));
        expect(connection.actions.map(({text}) => text)).toEqual(["Changed the preferences", "Selected regions", "Made moment images", "Moved or zoomed the view", "Changed a setting"]);
        send("startCode", false, `["${"x".repeat(500)}"]`);
        expect(logged().at(-1)).toHaveLength("Script: ".length + 201);
    });

    test("stop ends the jobs, stays, and logs the refusals once", () => {
        const {connection, session, send} = createConnection();
        const job = new TestJob();
        session.jobs = [job];
        send("setChannel");
        const {actions} = connection;
        connection.stop();
        expect([job.status, connection.isStopped, connection.isWorking]).toEqual(["cancelled", true, false]);
        for (let i = 0; i < 5; i++) {
            connection.noteRefusal();
        }
        expect(connection.actions).toBe(actions);
        rs.advanceTimersByTime(60 * minute);
        expect(connection.isShown).toBe(true);
        connection.allow();
        expect([connection.isShown, connection.isStopped]).toEqual([false, false]);
        connection.stop();
        connection.noteRefusal();
        expect(logged().filter(message => message.includes("refused"))).toHaveLength(2);
    });

    test("a script can give its name", () => {
        const {connection} = createConnection();
        connection.introduce(`  ${"Claude ".repeat(20)}`);
        expect(connection.name).toHaveLength(40);
    });

    test.each([
        ["setSpatialMatchingEnabled", "Matched images"],
        ["setSpectralReference", "Matched images"],
        ["setSpectralCoordinate", "Changed the coordinates or the axes"],
        ["setRasterScalingMatchingEnabled", "Matched images"],
        ["setRasterScaling", "Changed how an image is rendered"],
        ["setChannelMapEnabled", "Changed the channel map"],
        ["removeColorBlending", "Closed an image"],
        ["zoomToSizeXWcs", "Moved or zoomed the view"]
    ])("%s reads as %s", (name, text) => expect(textOfAction(name)).toBe(text));
});
