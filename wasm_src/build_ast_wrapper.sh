#!/usr/bin/env bash
command -v em++ >/dev/null 2>&1 || { echo "Script requires em++ but it's not installed or in PATH.Aborting." >&2; exit 1; }
cd "${0%/*}"
cd ast_wrapper
mkdir -p build
printf "Building AST wrapper..."
npx tsc -p tsconfig.json
# AST needs more stack than the default of 64 KB to draw a grid
em++ -std=c++11 -o build/ast_wrapper.js ast_wrapper.cc grf_debug.cc --pre-js build/pre.js --post-js build/post.js \
    -I../../wasm_libs/built/include -L../../wasm_libs/built/lib -last -last_pal -last_cminpack -lm -g0 -O2 -msimd128 \
    -s ALLOW_MEMORY_GROWTH=1 -s STACK_SIZE=1048576 -s NO_EXIT_RUNTIME=1 -s EXPORTED_RUNTIME_METHODS='["cwrap", "UTF8ToString", "HEAPF32", "HEAPF64"]' \
    -s EXPORTED_FUNCTIONS='["_malloc", "_free", "_plotGrid", "_emptyFitsChan", "_putFits", "_getFrameFromFitsChan", "_initDummyFrame", "_format", "_set", "_clear", "_transform", "_transform3D", "_getString", "_norm", "_axDistance", "_deleteObject", "_copy", "_invert", "_convert", "_createTransformedFrameset", "_createOffsetFrameset", "_fillTransformGrid", "_frame", "_addFrame", "_scaleMap2D", "_setI", "_setD"]'

printf "Checking for AST wrapper WASM..."
if [[ $(find build/ast_wrapper.js -type f -size +1000c 2>/dev/null) ]]; then
    echo "Found"
    # copy WASM module to public folder for serving
    mkdir -p ../../public/static/js
    cp build/ast_wrapper.wasm ../../public/static/js/
    # link wrapper to node modules
    mv build/ast_wrapper.js build/index.js
    # copy typings into build folder
    cp index.d.ts build/index.d.ts
    cd ../../node_modules
    rm -f ast_wrapper
    ln -s ../wasm_src/ast_wrapper/build ast_wrapper
else
    echo "Not found!"
    exit
fi