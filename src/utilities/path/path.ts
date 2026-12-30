/**
 * Returns a whole path of Windows as the backend writes it: `C:\data\a.fits` becomes `C:/data/a.fits`. Any other path stays as it is,
 * because names on Linux and macOS can have a backslash.
 */
export function withServerSlashes(path: string): string {
    const drive = /^\s*\/*([A-Za-z]):(?=[\\/]|\s*$)/.exec(path);
    if (!drive) {
        return path;
    }
    const names = path
        .slice(drive[0].length)
        .trim()
        .split(/[\\/]+/);
    return [`${drive[1].toUpperCase()}:`, ...names.filter(Boolean)].join("/");
}

/** Whether a path begins with a drive of Windows, such as `C:/data`. Then it is not relative to a folder. */
export function hasDrive(path: string): boolean {
    return /^\/*[A-Za-z]:([\\/]|$)/.test(path.trim());
}
