declare var Module: any;
declare var addOnPostRun: any;
const ctx: Worker = self as any;
const FLT_MAX = 3.402823466e+38;

// Initialize module properties
Module.nDataBytes = 4e6;
Module.nDataBytesCompressed = 1e6;
Module.dataPtr = null;
Module.dataPtrUint = null;
Module.debugOutput = false;
Module.id = -1;

addOnPostRun(() => {
    // Move all cwrap calls here
    const zfpDecompress = Module.cwrap("zfpDecompress", "number", ["number", "number", "number", "number", "number", "number"]);

    // Allocate a 4 MB uncompressed buffer and 1 MB compressed buffer
    Module.nDataBytes = 4e6;
    Module.nDataBytesCompressed = 1e6;
    Module.dataPtr = Module._malloc(Module.nDataBytes);
    Module.dataPtrUint = Module._malloc(Module.nDataBytesCompressed);

    ctx.postMessage(["ready"]);

    Module.zfpDecompressUint8WASM = function (u8: Uint8Array, compressedSize: number, nx: number, ny: number, precision: number) {
        let newNumDataBytes = nx * ny * 4;
        if (newNumDataBytes > Module.nDataBytes) {
            Module._free(Module.dataPtr);
            Module.nDataBytes = newNumDataBytes;
            Module.dataPtr = Module._malloc(Module.nDataBytes);
            if (Module.debugOutput) {
                console.log(`ZFP Worker ${Module.id} allocating new uncompressed buffer (${Module.nDataBytes / 1000} KB)`);
            }
        }

        let newNumDataBytesCompressed = u8.length;
        if (newNumDataBytesCompressed > Module.nDataBytesCompressed) {
            Module._free(Module.dataPtrUint);
            Module.nDataBytesCompressed = newNumDataBytesCompressed;
            Module.dataPtrUint = Module._malloc(Module.nDataBytesCompressed);
            if (Module.debugOutput) {
                console.log(`ZFP Worker ${Module.id} allocating new compressed buffer (${Module.nDataBytesCompressed / 1000} KB)`);
            }
        }

        // Every allocation, also one inside zfpDecompress, can grow the memory and detach the views of it.
        // So keep the pointers, and take the memory from HEAPU8 each time.
        Module.HEAPU8.set(new Uint8Array(u8.buffer, u8.byteOffset, compressedSize), Module.dataPtrUint);
        // Call function and get result
        if (zfpDecompress(Math.floor(precision), Module.dataPtr, nx, ny, Module.dataPtrUint, compressedSize) && compressedSize > 0) {
            throw new Error("ZFP cannot read the data");
        }

        return new Float32Array(Module.HEAPU8.buffer, Module.dataPtr, nx * ny);
        // END WASM
    };
});

ctx.onmessage = (event => {
    if (event.data && Array.isArray(event.data) && event.data.length > 1) {
        let eventName = event.data[0];

        if (eventName === "debug") {
            Module.debugOutput = event.data[1];
        }
        if (eventName === "setid") {
            Module.id = event.data[1];
        } else if (eventName === "decompress" || eventName === "preview decompress") {
            const eventArgs = event.data[2];
            const compressedView = new Uint8Array(event.data[1], 0, eventArgs.subsetLength);
            if (Module.debugOutput) {
                performance.mark("decompressStart");
            }
            let imageData: Float32Array | undefined;
            try {
                imageData = Module.zfpDecompressUint8WASM(compressedView, eventArgs.subsetLength, eventArgs.width, eventArgs.subsetHeight, eventArgs.compression);
            } catch (err) {
                console.error(err);
            }
            if (Module.debugOutput) {
                performance.mark("decompressEnd");
            }
            let outputView = new Float32Array(event.data[1], 0, eventArgs.width * eventArgs.subsetHeight);
            // The pixels of data that cannot be read are undefined, and the last item of the answer says so.
            if (imageData) {
                outputView.set(imageData);
            }

            // put NaNs back into data
            let decodedIndex = 0;
            let fillVal = false;

            for (let L of eventArgs.nanEncodings) {
                if (fillVal) {
                    // Some shader compilers have trouble with NaN checks, so we instead use a dummy value of -FLT_MAX
                    outputView.fill(-FLT_MAX, decodedIndex, decodedIndex + L);
                }
                fillVal = !fillVal;
                decodedIndex += L;
            }

            ctx.postMessage([eventName, event.data[1], {
                width: eventArgs.width,
                subsetHeight: eventArgs.subsetHeight,
                subsetLength: eventArgs.subsetLength,
                requestId: eventArgs.requestId,
                tileCoordinate: eventArgs.tileCoordinate,
                layer: eventArgs.layer,
                fileId: eventArgs.fileId,
                channel: eventArgs.channel,
                stokes: eventArgs.stokes,
                compression: eventArgs.compression,
                connectionNumber: eventArgs.connectionNumber
            }, !imageData], [event.data[1]]);

            if (Module.debugOutput) {
                performance.measure("dtDecompress", "decompressStart", "decompressEnd");
                const dt = performance.getEntriesByName("dtDecompress")[0].duration;
                performance.clearMarks();
                performance.clearMeasures();
                const eventSize = (4e-6 * eventArgs.width * eventArgs.subsetHeight);
                setTimeout(() => {
                    console.log(`ZFP Worker ${Module.id} decompressed ${eventSize.toFixed(2)} MB in ${dt.toFixed(2)} ms at ${(1e3 * eventSize / dt).toFixed(2)} MB/s (${(1e3 * eventSize / dt / 4).toFixed(2)} Mpix/s)`);
                }, 100);
            }
        }
    }

});

module.exports = Module;
