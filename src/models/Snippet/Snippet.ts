/* eslint-disable @typescript-eslint/naming-convention */
const {version} = require("../../../package.json");

export class Snippet {
    code: string;
    snippetVersion: number;
    frontendVersion: string;
    description?: string;
    tags?: string[];
    categories: string[];
    requires?: string[];
    /** Set by the server on the snippets that a site shares with all users */
    siteScoped?: boolean;

    public static readonly FRONTEND_VERSION = version;
    public static readonly SNIPPET_VERSION = 1;
}
/* eslint-enable @typescript-eslint/naming-convention */
