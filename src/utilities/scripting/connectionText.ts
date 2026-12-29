/** The address of the session, for a browser or a script. */
export interface SessionAddress {
    url: string;
    /** Whether the address has the access token, so that whoever has it can use the session. */
    hasToken: boolean;
}

/**
 * Returns the address of the session from the address of the page. The desktop app opens the page from a file, which has the address of the
 * backend as a parameter.
 */
export function sessionAddressOf(pageUrl: string): SessionAddress {
    const page = new URL(pageUrl);
    const token = page.searchParams.get("token");
    const socketUrl = page.searchParams.get("socketUrl");
    const base = page.protocol.startsWith("file") && socketUrl ? socketUrl.replace(/^ws/, "http") : `${page.origin}${page.pathname}`;
    return {url: token ? `${base}?token=${encodeURIComponent(token)}` : base, hasToken: !!token};
}

/** Returns the Python code that connects to the session. */
export function pythonConnectionOf({url}: SessionAddress, sessionId: number): string {
    // A JSON string is also a Python string.
    return `from carta import Session\nsession = Session.interact(${JSON.stringify(url)}, ${sessionId})\n`;
}
