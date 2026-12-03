FROM emscripten/emsdk:4.0.3

ENV DEBIAN_FRONTEND=noninteractive

# Install build dependencies and update TLS certificates
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        bash curl wget git python3 make cmake \
        gcc g++ pkg-config ca-certificates openssl && \
    update-ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# Install Node.js 22 and 24
RUN curl -fsSL https://deb.nodesource.com/setup_24.x | bash - && \
    apt-get update && \
    apt-get install -y nodejs && \
    npm install -g n && \
    n 22 && \
    n 24 && \
    rm -rf /var/lib/apt/lists/*

ENV PATH="/usr/local/bin:${PATH}"

# Install uv and Python 3.11 for the carta-python compatibility checks
COPY --from=ghcr.io/astral-sh/uv:0.13.12 /uv /uvx /usr/local/bin/
ENV UV_PYTHON_INSTALL_DIR=/opt/uv/python
RUN uv python install 3.11

# Copy CARTA WASM library sources and build scripts
WORKDIR /opt/carta

COPY wasm_libs/ ./wasm_libs/

# Build AST, ZFP, Zstandard and GSL
RUN bash -c 'set -e; \
    source /emsdk/emsdk_env.sh; \
    cd /opt/carta; \
    bash ./wasm_libs/build_libs.sh'

# Pre-populate the npm cache so CI can install with --prefer-offline;
# packages changed after the image was built are still fetched from the registry
ENV npm_config_cache=/opt/carta/npm-cache
COPY package.json package-lock.json /tmp/npm-seed/
RUN cd /tmp/npm-seed && \
    npm ci --ignore-scripts --no-audit --fund=false && \
    rm -rf /tmp/npm-seed

# Keep the precompiled libraries in the image
WORKDIR /src

CMD ["/bin/bash"]
