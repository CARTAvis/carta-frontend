/** A complete date as AST writes it, at the hour 24 */
const HOUR_24 = /^( *)(\d{1,4})-(\d\d)-(\d\d)([ T])24(:00:00(?:\.0*)?)$/;

/**
 * Writes the end of a day as the start of the next day. AST takes the date from a time before it rounds the seconds. So a time that is a
 * little before midnight gives "2026-12-30T24:00:00", which is not the usual way to write 2026-12-31T00:00:00. Other text stays as it is.
 */
export function withoutHour24(text: string): string {
    const match = HOUR_24.exec(text);
    if (!match) {
        return text;
    }
    const [, space, year, month, day, separator, rest] = match;
    const date = new Date(0);
    // Not with `Date.UTC`, which takes the years from 0 to 99 as 1900 to 1999
    date.setUTCFullYear(Number(year), Number(month) - 1, Number(day) + 1);
    const [y, m, d] = [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()].map(String);
    return `${space}${y.padStart(year.length, "0")}-${m.padStart(2, "0")}-${d.padStart(2, "0")}${separator}00${rest}`;
}
