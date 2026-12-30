import {IconNames, Icons, IconSize} from "@blueprintjs/icons";
import {rs} from "@rstest/core";

import {loadIcons} from "./loadIcons";

test("the shapes of all icons are there before the first picture, in both sizes", async () => {
    const error = rs.spyOn(console, "error");
    await loadIcons();
    for (const size of [IconSize.STANDARD, IconSize.LARGE]) {
        expect(Object.values(IconNames).filter(name => Icons.getPaths(name, size) === undefined)).toEqual([]);
    }
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
});
