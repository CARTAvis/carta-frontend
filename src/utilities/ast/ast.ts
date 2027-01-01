import * as AST from "ast_wrapper";

import {CatalogSystemType, SystemType} from "enums";

import {type CatalogCoordinateSystem} from "../catalog/types";

/** The sky systems that AUTO can show, as a workspace saves them. */
const SKY_SYSTEMS: readonly unknown[] = [SystemType.Ecliptic, SystemType.FK4, SystemType.FK5, SystemType.Galactic, SystemType.ICRS];

export function isSkySystem(value: unknown): value is SystemType {
    return SKY_SYSTEMS.includes(value);
}

/** A coordinate system. The equinox and epoch are those of a file. Without them, the standard ones of the system count. */
export interface SkySystem {
    system: SystemType | CatalogSystemType;
    equinox?: string;
    epoch?: string;
}

export class ASTSettingsString {
    stringList: Array<string>;

    constructor() {
        this.stringList = [];
    }

    add(name: string, value: any, shouldStoreIf: boolean = true) {
        if (value !== undefined && shouldStoreIf) {
            const storedValue = typeof value === "boolean" ? (value ? 1 : 0) : value;
            this.stringList.push(`${name}=${storedValue}`);
        }
    }

    addSection(section: string) {
        if (section !== undefined) {
            this.stringList.push(section);
        }
    }

    toString() {
        return this.stringList.filter(str => str.length > 0).join(", ");
    }
}

/**
 * Get the Equinox and Epoch values for a given coordinate system.
 *
 * - Returns `{equinox: "B1950.0", epoch: "B1950.0"}` for `FK4`.
 * - Returns `{equinox: "J2000.0", epoch: "J2000.0"}` for non-image/pixel systems other than `FK4`.
 * - Returns `null` for image/pixel systems (`Image`, `Pixel0`, `Pixel1`).
 *
 * @param system - The coordinate system type
 * @returns An object with equinox and epoch strings, or `null` when not applicable
 */
function getEquinoxEpochForSystem(system: SystemType | CatalogSystemType): {equinox: string; epoch: string} | null {
    if (system === SystemType.FK4) {
        return {equinox: "B1950.0", epoch: "B1950.0"};
    } else if (system !== SystemType.Image && system !== CatalogSystemType.Pixel0 && system !== CatalogSystemType.Pixel1) {
        return {equinox: "J2000.0", epoch: "J2000.0"};
    }
    return null;
}

/** AST accepts equinoxes and epochs in the Besselian/Julian year form. */
function getValidAstEpoch(value: string | null | undefined): string | undefined {
    const normalizedValue = value?.trim().toUpperCase();
    return normalizedValue && /^[BJ]\d{4}(?:\.\d+)?$/.test(normalizedValue) ? normalizedValue : undefined;
}

/**
 * Adds the system to an AST settings string, with its equinox and epoch. Pixel systems have none.
 *
 * FK4 uses the equinox and epoch of the file if they are given, and FK5 and Ecliptic its equinox. All others are the standard ones.
 */
export function setAstStringSystem(astString: ASTSettingsString, {system, equinox, epoch}: SkySystem): void {
    astString.add("System", system);
    const standard = getEquinoxEpochForSystem(system);
    if (standard) {
        const hasOwnEquinox = system === SystemType.FK4 || system === SystemType.FK5 || system === SystemType.Ecliptic;
        astString.add("Equinox", (hasOwnEquinox && equinox) || standard.equinox);
        astString.add("Epoch", (system === SystemType.FK4 && epoch) || standard.epoch);
    }
}

/** Sets the system of an AST `FrameSet` as {@link setAstStringSystem} does. */
export function setAstSystem(astTransform: AST.FrameSet, sky: SkySystem): void {
    const astString = new ASTSettingsString();
    setAstStringSystem(astString, sky);
    AST.set(astTransform, astString.toString());
}

/**
 * Set an AST transform to the coordinate frame declared by a catalog. Catalog source metadata is
 * authoritative here; the overlay's display defaults describe the image UI and must not change how
 * catalog values are interpreted.
 */
export function setAstCatalogSystem(astTransform: AST.FrameSet, catalogCoordinateSystem: CatalogCoordinateSystem): void {
    const astString = new ASTSettingsString();
    const system = catalogCoordinateSystem.system;
    astString.add("System", system);

    if (system !== CatalogSystemType.Pixel0 && system !== CatalogSystemType.Pixel1) {
        const values = getEquinoxEpochForSystem(system);
        astString.add("Equinox", getValidAstEpoch(catalogCoordinateSystem.equinox) ?? values?.equinox);
        astString.add("Epoch", getValidAstEpoch(catalogCoordinateSystem.epoch) ?? values?.epoch);
    }

    if (astString.toString().length > 0) {
        AST.set(astTransform, astString.toString());
    }
}
