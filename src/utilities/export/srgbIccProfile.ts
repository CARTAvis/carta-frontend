// An ICC version 2 display profile for sRGB (IEC 61966-2.1), written in code so
// that the PDF export does not ship a binary file. The colorants are the sRGB
// primaries adapted to D50 with the Bradford transform, as in the common
// sRGB profiles. The tone curve has 1024 points of the sRGB transfer function.

const D50 = [0.9642, 1.0, 0.8249];
const D65 = [0.9505, 1.0, 1.089];
const RED = [0.4361, 0.2225, 0.0139];
const GREEN = [0.3851, 0.7169, 0.0971];
const BLUE = [0.1431, 0.0606, 0.7141];
const CURVE_POINTS = 1024;
const DESCRIPTION = "sRGB IEC61966-2.1";

class ByteWriter {
    private bytes: number[] = [];

    get length(): number {
        return this.bytes.length;
    }

    uint8(value: number) {
        this.bytes.push(value & 0xff);
    }

    uint16(value: number) {
        this.uint8(value >> 8);
        this.uint8(value);
    }

    uint32(value: number) {
        this.uint16(value >>> 16);
        this.uint16(value & 0xffff);
    }

    ascii(text: string) {
        for (let i = 0; i < text.length; i++) this.uint8(text.charCodeAt(i));
    }

    s15Fixed16(value: number) {
        this.uint32(Math.round(value * 65536) >>> 0);
    }

    xyz(values: number[]) {
        values.forEach(value => this.s15Fixed16(value));
    }

    zeros(count: number) {
        for (let i = 0; i < count; i++) this.uint8(0);
    }

    alignTo4() {
        while (this.bytes.length % 4) this.uint8(0);
    }

    append(other: ByteWriter) {
        this.bytes.push(...other.bytes);
    }

    setUint32(offset: number, value: number) {
        this.bytes[offset] = (value >>> 24) & 0xff;
        this.bytes[offset + 1] = (value >>> 16) & 0xff;
        this.bytes[offset + 2] = (value >>> 8) & 0xff;
        this.bytes[offset + 3] = value & 0xff;
    }

    toUint8Array(): Uint8Array {
        return Uint8Array.from(this.bytes);
    }
}

function srgbToLinear(value: number): number {
    return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}

function xyzTag(values: number[]): ByteWriter {
    const tag = new ByteWriter();
    tag.ascii("XYZ ");
    tag.zeros(4);
    tag.xyz(values);
    return tag;
}

function descriptionTag(): ByteWriter {
    const tag = new ByteWriter();
    tag.ascii("desc");
    tag.zeros(4);
    tag.uint32(DESCRIPTION.length + 1);
    tag.ascii(DESCRIPTION);
    tag.uint8(0);
    // No Unicode and no ScriptCode description.
    tag.uint32(0);
    tag.uint32(0);
    tag.uint16(0);
    tag.uint8(0);
    tag.zeros(67);
    return tag;
}

function textTag(text: string): ByteWriter {
    const tag = new ByteWriter();
    tag.ascii("text");
    tag.zeros(4);
    tag.ascii(text);
    tag.uint8(0);
    return tag;
}

function curveTag(): ByteWriter {
    const tag = new ByteWriter();
    tag.ascii("curv");
    tag.zeros(4);
    tag.uint32(CURVE_POINTS);
    for (let i = 0; i < CURVE_POINTS; i++) {
        tag.uint16(Math.round(srgbToLinear(i / (CURVE_POINTS - 1)) * 65535));
    }
    return tag;
}

/** Returns the bytes of an sRGB ICC profile. */
export function createSrgbIccProfile(): Uint8Array {
    const curve = curveTag();
    // The three tone curves share one tag.
    const tags: [string, ByteWriter][] = [
        ["desc", descriptionTag()],
        ["cprt", textTag("No copyright, use freely")],
        ["wtpt", xyzTag(D65)],
        ["rXYZ", xyzTag(RED)],
        ["gXYZ", xyzTag(GREEN)],
        ["bXYZ", xyzTag(BLUE)],
        ["rTRC", curve],
        ["gTRC", curve],
        ["bTRC", curve]
    ];

    const headerSize = 128;
    const tableSize = 4 + 12 * tags.length;
    const data = new ByteWriter();
    const table = new ByteWriter();
    table.uint32(tags.length);
    const offsets = new Map<ByteWriter, number>();
    for (const [signature, tag] of tags) {
        let offset = offsets.get(tag);
        if (offset === undefined) {
            offset = headerSize + tableSize + data.length;
            offsets.set(tag, offset);
            data.append(tag);
            data.alignTo4();
        }
        table.ascii(signature);
        table.uint32(offset);
        table.uint32(tag.length);
    }

    const profile = new ByteWriter();
    profile.uint32(0); // The size, set below.
    profile.zeros(4); // Preferred CMM
    profile.uint32(0x02100000); // Version 2.1
    profile.ascii("mntr");
    profile.ascii("RGB ");
    profile.ascii("XYZ ");
    profile.zeros(12); // Date and time
    profile.ascii("acsp");
    profile.zeros(4); // Platform
    profile.zeros(4); // Flags
    profile.zeros(8); // Manufacturer and model
    profile.zeros(8); // Attributes
    profile.uint32(0); // Perceptual rendering intent
    profile.xyz(D50); // The illuminant of the connection space
    profile.zeros(4); // Creator
    profile.zeros(16); // Profile ID
    profile.zeros(28); // Reserved
    profile.append(table);
    profile.append(data);
    profile.setUint32(0, profile.length);
    return profile.toUint8Array();
}
