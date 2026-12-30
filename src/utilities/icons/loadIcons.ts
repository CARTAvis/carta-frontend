import {getIconPaths, type IconName, IconNames, Icons, IconSize} from "@blueprintjs/icons";

/**
 * Loads the shapes of all icons, which are part of the program. Blueprint would get them from files of their own after the first picture,
 * and draw the icons with a font until then. A browser can hold such a request back for 20 s after the page is loaded again.
 */
export async function loadIcons(): Promise<void> {
    Icons.setLoaderOptions({loader: async (name, size) => getIconPaths(name, size)});
    const names: IconName[] = Object.values(IconNames);
    await Promise.all([Icons.load(names, IconSize.STANDARD), Icons.load(names, IconSize.LARGE)]);
}
