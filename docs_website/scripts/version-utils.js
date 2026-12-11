import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export function getDocsWebsiteDir(defaultDir) {
    return process.env.CARTA_DOCS_DIR ? path.resolve(process.env.CARTA_DOCS_DIR) : defaultDir;
}

export function assertValidVersion(version, usageMessage, nextMessage) {
    if (!version) {
        console.error(usageMessage);
        process.exit(1);
    }
    if (version === "next") {
        console.error(nextMessage);
        process.exit(1);
    }
    if (version === "public" || version === "." || version === ".." || path.basename(version) !== version) {
        console.error(`Error: Invalid docs version "${version}".`);
        process.exit(1);
    }
}

export function readVersions(docsWebsiteDir) {
    return JSON.parse(fs.readFileSync(path.join(docsWebsiteDir, "versions.json"), "utf8"));
}

export function writeVersions(docsWebsiteDir, versions) {
    const versionsFile = path.join(docsWebsiteDir, "versions.json");
    fs.writeFileSync(versionsFile, JSON.stringify(versions, null, 2) + "\n", "utf8");
    const prettierBin = path.join(docsWebsiteDir, "node_modules", ".bin", "prettier");
    if (fs.existsSync(prettierBin)) {
        execFileSync(prettierBin, ["--write", versionsFile], {stdio: "ignore"});
    }
}
