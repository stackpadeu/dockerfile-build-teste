# dockerfile-build-test

A tiny zero-dependency app used to validate Stackpad's **Layer 1** (honor a user
`Dockerfile`). Copy these three files to the root of a fresh GitHub repo, then
add it in Stackpad via **New Project → GitHub**.

## What it proves

- `builder=auto` (the default) picks the **Dockerfile** over Nixpacks because an
  exact-case `Dockerfile` is present at the repo root.
- The image builds with `docker build -f Dockerfile` (no `--no-cache`, shared
  BuildKit layer cache), then runs on Stackpad's Kata runtime unchanged.
- The container listens on the service port (default **3000**) and passes the
  TCP deploy gate → the service goes **ready** and serves over HTTPS.
- The `--build-arg` channel works: `BUILD_STAMP` is baked at build time and
  shown in the response body.

## Files

- `Dockerfile` — the build (capital-D, repo root).
- `server.js` — pure Node `http` server on `PORT` (Stackpad injects it).
- `package.json` — metadata only (no dependencies).

## Expected

The build log shows `→ Builder: dockerfile (Dockerfile at Dockerfile)`, and the
service responds with `Hello from a Stackpad Dockerfile build! 🐳`.

To force Nixpacks instead (opt-out), set the service's builder to `nixpacks`.
