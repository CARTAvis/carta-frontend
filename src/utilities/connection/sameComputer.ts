/** The mark that a backend adds to the address that it opens itself in the browser of its own computer. It never prints the mark. */
const LOCAL_PARAM = "local";
const STORAGE_KEY = "serverOnSameComputer";

type PageWindow = Pick<Window, "location" | "history" | "sessionStorage">;

function isLoopback(hostname: string): boolean {
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}

/** Names the server of the page. Another server on the same port of a later day, such as one behind an SSH tunnel, has another token. */
function serverNameOf(page: URL): string {
    return `${page.host} ${page.searchParams.get("token") ?? ""}`;
}

/**
 * Takes the mark out of the address of the page, so that a copied address does not have it, and remembers it for this tab. Call this once,
 * before anything else reads the address.
 */
export function rememberLocalMark(pageWindow: PageWindow = window): void {
    const page = new URL(pageWindow.location.href);
    if (!page.searchParams.has(LOCAL_PARAM)) {
        return;
    }
    const isLocal = page.searchParams.get(LOCAL_PARAM) === "1" && isLoopback(page.hostname);
    page.searchParams.delete(LOCAL_PARAM);
    pageWindow.history.replaceState(pageWindow.history.state, "", page);
    try {
        if (isLocal) {
            pageWindow.sessionStorage.setItem(STORAGE_KEY, serverNameOf(page));
        } else {
            pageWindow.sessionStorage.removeItem(STORAGE_KEY);
        }
    } catch (err) {
        // The browser keeps nothing for the page. Then the server counts as another computer.
        console.warn(err);
    }
}

/**
 * Whether the server runs on the computer of the user for certain, so that a file on the server is a file of the user. An address of the
 * own computer is not enough, because it can be a tunnel to another one. When it is not certain, the answer is no.
 */
export function isServerOnSameComputer(pageWindow: PageWindow = window): boolean {
    const page = new URL(pageWindow.location.href);
    if (page.protocol === "file:") {
        // The desktop app starts its own server, and gives its address.
        const socketUrl = page.searchParams.get("socketUrl");
        try {
            return !!socketUrl && isLoopback(new URL(socketUrl).hostname);
        } catch {
            return false;
        }
    }
    try {
        return isLoopback(page.hostname) && pageWindow.sessionStorage.getItem(STORAGE_KEY) === serverNameOf(page);
    } catch {
        return false;
    }
}
