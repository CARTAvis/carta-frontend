import moment from "moment/moment";

import type {SavedSession} from "./SavedSessions";

const MAX_NAMES = 2;

/** Returns the names of the first images, such as "a.fits, b.fits and 3 more". */
export function describeImages({images}: SavedSession): string {
    return images.length > MAX_NAMES ? `${images.slice(0, MAX_NAMES).join(", ")} and ${images.length - MAX_NAMES} more` : images.join(", ");
}

/** Returns when the copy of the session was made, such as "Today 14:05". */
export function describeTime({time}: SavedSession): string {
    return moment(time).calendar(null, {sameDay: "[Today] HH:mm", lastDay: "[Yesterday] HH:mm", lastWeek: "D MMM HH:mm", sameElse: "D MMM YYYY"});
}
