import {isServerOnSameComputer, rememberLocalMark} from "./sameComputer";

/** A tab of a browser. Its storage stays when it opens another address. */
function createTab(href: string) {
    const stored = new Map<string, string>();
    const tab = {
        location: {href},
        history: {state: {a: 1}, replaceState: (_state: unknown, _title: string, url: URL) => (tab.location.href = url.toString())},
        sessionStorage: {getItem: (key: string) => stored.get(key) ?? null, setItem: (key: string, value: string) => stored.set(key, value), removeItem: (key: string) => stored.delete(key)}
    };
    const open = (address: string) => {
        tab.location.href = address;
        rememberLocalMark(tab as never);
        return isServerOnSameComputer(tab as never);
    };
    return {tab, open};
}

describe("whether the server is on the computer of the user", () => {
    test.each([
        ["http://localhost:3002/?token=a&local=1", true],
        ["http://127.0.0.1:3002/?local=1&token=a", true],
        ["http://[::1]:3002/?token=a&local=1", true],
        // A tunnel, a printed address
        ["http://localhost:3002/?token=a", false],
        ["http://localhost:3002/?token=a&local=0", false],
        // The mark on an address of another computer means nothing
        ["http://100.64.0.7:3002/?token=a&local=1", false],
        ["https://carta.example.org/?local=1", false],
        ["http://localhost.example.org/?local=1", false],
        // The desktop app
        ["file:///Applications/CARTA.app/index.html?socketUrl=ws://localhost:3002&token=a", true],
        ["file:///opt/carta/index.html?socketUrl=ws://127.0.0.1:3002", true],
        ["file:///opt/carta/index.html?socketUrl=wss://carta.example.org/socket", false],
        ["file:///opt/carta/index.html?socketUrl=x", false],
        ["file:///opt/carta/index.html", false]
    ])("%s: %s", (address, isSameComputer) => {
        expect(createTab(address).open(address)).toBe(isSameComputer);
    });

    test("takes the mark out of the address, and keeps the rest and the answer after a reload", () => {
        const {tab, open} = createTab("");
        expect(open("http://localhost:3002/?token=a&local=1&file=x.fits#top")).toBe(true);
        expect(tab.location.href).toBe("http://localhost:3002/?token=a&file=x.fits#top");
        expect(open(tab.location.href)).toBe(true);
        // A copied address in another tab
        expect(createTab("").open(tab.location.href)).toBe(false);
    });

    test("does not take a tunnel on the same port for the server that was there before", () => {
        const {open} = createTab("");
        expect(open("http://localhost:3002/?token=a&local=1")).toBe(true);
        expect(open("http://localhost:3002/?token=b")).toBe(false);
        expect(open("http://localhost:3003/?token=a")).toBe(false);
    });

    test("says no when the browser keeps nothing", () => {
        const {tab, open} = createTab("");
        tab.sessionStorage.setItem = () => {
            throw new Error("denied");
        };
        expect(open("http://localhost:3002/?local=1")).toBe(false);
        expect(tab.location.href).toBe("http://localhost:3002/");
    });
});
