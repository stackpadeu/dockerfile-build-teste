# Layer 1 validation Dockerfile — honored by Stackpad when builder=auto (default)
# and an exact-case `Dockerfile` is present. Kept intentionally tiny.
FROM node:22-alpine

WORKDIR /app

# --build-arg channel: Stackpad offers the merged env as build-args. A declared
# ARG is the per-variable consent gate — undeclared args are ignored by BuildKit.
# Declare one to prove it flows through to the image.
ARG BUILD_STAMP="unset"
ENV BUILD_STAMP=$BUILD_STAMP

# (Optional) BuildKit secret channel — the full env is mounted at build time
# WITHOUT baking it into the image. Uncomment to consume it:
#   RUN --mount=type=secret,id=env,target=/app/.env cat /app/.env >/dev/null

COPY server.js ./

# EXPOSE is informational on Stackpad (never drives routing) — the service port
# (default 3000) is authoritative. Keep them aligned so the deploy gate passes.
EXPOSE 3000

CMD ["node", "server.js"]
