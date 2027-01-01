#!/usr/bin/env bash
cd "${0%/*}"
# Build ZFP wrapper
bash ./build_zfp_wrapper.sh
# Build custom computation code
bash ./build_carta_computation.sh
# Build GSL wrappers
bash ./build_gsl_wrapper.sh

