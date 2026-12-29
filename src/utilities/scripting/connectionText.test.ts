import {pythonConnectionOf, sessionAddressOf} from "./connectionText";

describe("the text that connects a script", () => {
    test.each([
        ["http://localhost:3002/?token=ab-1&folder=x#top", "http://localhost:3002/?token=ab-1", true],
        ["https://carta.example.org/frontend/?workspace=4", "https://carta.example.org/frontend/", false],
        ["file:///Applications/CARTA.app/index.html?socketUrl=ws://localhost:3002&token=ab", "http://localhost:3002?token=ab", true],
        ["file:///Applications/CARTA.app/index.html?socketUrl=wss://carta.example.org/socket", "https://carta.example.org/socket", false]
    ])("the address of %s is %s", (page, url, hasToken) => {
        expect(sessionAddressOf(page)).toEqual({url, hasToken});
    });

    test("is Python code", () => {
        expect(pythonConnectionOf({url: 'http://a/?token="x', hasToken: true}, 12)).toBe('from carta import Session\nsession = Session.interact("http://a/?token=\\"x", 12)\n');
    });
});
