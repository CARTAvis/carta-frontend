import {createSrgbIccProfile} from "./srgbIccProfile";

function ascii(bytes: Uint8Array, offset: number, length: number): string {
    return String.fromCharCode(...bytes.subarray(offset, offset + length));
}

test("writes a valid ICC version 2 sRGB display profile", () => {
    const profile = createSrgbIccProfile();
    const view = new DataView(profile.buffer);

    expect(view.getUint32(0)).toBe(profile.length);
    expect(view.getUint32(8)).toBe(0x02100000);
    expect(ascii(profile, 12, 12)).toBe("mntrRGB XYZ ");
    expect(ascii(profile, 36, 4)).toBe("acsp");
    // The D50 illuminant, in s15Fixed16 numbers.
    expect([view.getInt32(68), view.getInt32(72), view.getInt32(76)]).toEqual([63190, 65536, 54061]);

    const tags = new Map<string, {offset: number; size: number}>();
    for (let i = 0; i < view.getUint32(128); i++) {
        const entry = 132 + 12 * i;
        tags.set(ascii(profile, entry, 4), {offset: view.getUint32(entry + 4), size: view.getUint32(entry + 8)});
    }
    expect([...tags.keys()].sort()).toEqual(["bTRC", "bXYZ", "cprt", "desc", "gTRC", "gXYZ", "rTRC", "rXYZ", "wtpt"]);
    tags.forEach(({offset, size}) => {
        expect(offset % 4).toBe(0);
        expect(offset + size).toBeLessThanOrEqual(profile.length);
    });
    expect(ascii(profile, tags.get("desc")!.offset + 12, 17)).toBe("sRGB IEC61966-2.1");

    const curve = tags.get("rTRC")!;
    expect(tags.get("gTRC")).toEqual(curve);
    expect(ascii(profile, curve.offset, 4)).toBe("curv");
    const points = view.getUint32(curve.offset + 8);
    expect(curve.size).toBe(12 + 2 * points);
    const point = (index: number) => view.getUint16(curve.offset + 12 + 2 * index) / 65535;
    expect(point(0)).toBe(0);
    expect(point(points - 1)).toBe(1);
    // sRGB 0.5 is 0.214 in linear light.
    expect(point(Math.round((points - 1) / 2))).toBeCloseTo(0.214, 3);
});
