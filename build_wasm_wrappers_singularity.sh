#!/bin/bash
cd "${0%/*}"

VERSION=2
EMSDK_VERSION=7.0.1
sandbox="emscripten-${EMSDK_VERSION}.simg"

if singularity version ; then
    echo "Using singularity V3.x"
    VERSION=3
else
    echo "Using singularity V2.x"
fi

if [ $VERSION == "3" ]; then
    if [ -d "$sandbox" ]; then
        echo "Using existing singularity container"
    else
        singularity build --sandbox "$sandbox" "docker://emscripten/emsdk:$EMSDK_VERSION"
    fi
    singularity exec --writable "$sandbox" npm run build-wrappers
else
    if singularity check "emsdk-$EMSDK_VERSION.simg" ; then
        echo "Using existing singularity container"
    else
        singularity pull "docker://emscripten/emsdk:$EMSDK_VERSION"
    fi
    echo "Building WebAssembly wrappers using singularity"
    singularity exec "emsdk-$EMSDK_VERSION.simg" npm run build-wrappers
fi

