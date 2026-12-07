# cant escape node
FROM node:26.12.1-slim

WORKDIR /nnda.dev

COPY \
  package.json \
  bun.lock \
  dev/config/requirements.txt \
  ./

# RUN \
#   apk update && \
#   apk add --no-cache \
#   bash \
#   ca-certificates \
#   git \
#   python3 \
#   py3-pip \
#   curl \
#   unzip

SHELL [ "/bin/bash", "-c" ]

RUN apt update && \
    apt install -y --no-install-recommends \
    curl \
    git \
    ca-certificates \
    python3 \
    python3-pip \
    python3-venv \
    unzip \
    && rm -rf /var/lib/apt/lists/* \
    && ln -s /usr/bin/python3 /usr/bin/python && \
    curl -fsSL https://bun.com/install | bash -s "bun-v1.4.4"

ENV BUN_INSTALL="/root/.bun"
ENV PATH="$BUN_INSTALL/bin:$PATH"

RUN bun install --frozen-lockfile --exact && \
    python -m venv . && \
    source ./bin/activate && \
    pip install -r requirements.txt && \
    rm -rf ./*
