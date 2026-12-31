import * as AST from "ast_wrapper";

import {CatalogSystemType, SystemType} from "enums";
import {type OverlayGlobalSettings} from "stores/OverlayStore/OverlayStore";

import {type CatalogCoordinateSystem} from "../catalog/types";

/** The sky systems that AUTO can show, as a workspace saves them. */
const SKY_SYSTEMS: readonly unknown[] = [SystemType.Ecliptic, SystemType.FK4, SystemType.FK5, SystemType.Galactic, SystemType.ICRS];

export function isSkySystem(value: unknown): value is SystemType {
    return SKY_SYSTEMS.includes(value);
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
 * Set the `System` on an AST settings string and add `Equinox`/`Epoch` for that system when applicable.
 *
 * Behavior:
 * - For image/pixel systems (`Image`, `Pixel0`, `Pixel1`): only `System` is added, and no `Equinox`/`Epoch` are appended.
 * - For other systems: `System` is added, and `Equinox`/`Epoch` are determined by the system and defaults.
 * - If `system` equals the `defaultSystem` in `overlayGlobalSettings`:
 *   - `FK4`: use `defaultEquinox` and `defaultEpoch` from `overlayGlobalSettings`.
 *   - `FK5`/`Ecliptic`: use `defaultEquinox` and the epoch from the standard values for the system.
 *   - Others: use the standard values returned by `getEquinoxEpochForSystem`.
 * - If `system` differs from `defaultSystem`: always use the standard values returned by `getEquinoxEpochForSystem`.
 *
 * @param astString - The AST settings string to update
 * @param system - The coordinate system to set and to use for Equinox/Epoch values
 * @param overlayGlobalSettings - The overlay global settings containing defaults
 */
export function setAstStringSystem(astString: ASTSettingsString, system: SystemType | CatalogSystemType | undefined, overlayGlobalSettings: OverlayGlobalSettings): void {
    if (system === undefined) {
        return;
    }

    const global = overlayGlobalSettings;
    const defaultSystem = global.defaultSystem;

    astString.add("System", system);

    // For Image (pixel) coordinates, do not add Equinox or Epoch
    if (system === SystemType.Image || system === CatalogSystemType.Pixel0 || system === CatalogSystemType.Pixel1) {
        return;
    }

    const values = getEquinoxEpochForSystem(system);

    if (system === defaultSystem) {
        if (system === SystemType.FK4) {
            astString.add("Equinox", global.defaultEquinox);
            astString.add("Epoch", global.defaultEpoch);
        } else if (system === SystemType.FK5 || system === SystemType.Ecliptic) {
            astString.add("Equinox", global.defaultEquinox);
            astString.add("Epoch", values?.epoch);
        } else {
            astString.add("Equinox", values?.equinox);
            astString.add("Epoch", values?.epoch);
        }
    } else {
        astString.add("Equinox", values?.equinox);
        astString.add("Epoch", values?.epoch);
    }
}

/**
 * Set the `System` on an AST `FrameSet` and apply `Equinox`/`Epoch` for that system when applicable.
 *
 * Builds an internal settings string via `setAstStringSystem` and calls `AST.set` on
 * the provided `FrameSet` only if the settings string is non-empty.
 *
 * @param astTransform - The AST `FrameSet` to configure
 * @param system - The coordinate system to set and to use for Equinox/Epoch values
 * @param overlayGlobalSettings - The overlay global settings containing defaults
 */
export function setAstSystem(astTransform: AST.FrameSet, system: SystemType | CatalogSystemType, overlayGlobalSettings: OverlayGlobalSettings): void {
    const astString = new ASTSettingsString();
    setAstStringSystem(astString, system, overlayGlobalSettings);
    if (astString.toString().length > 0) {
        AST.set(astTransform, astString.toString());
    }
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
