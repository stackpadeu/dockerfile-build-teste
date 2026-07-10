// Minimal zero-dependency HTTP server — proves a Stackpad Dockerfile build
// produces a running, reachable container. Listens on PORT (Stackpad injects
// it; defaults to 3000, the service default). BUILD_STAMP is baked at build
// time via a Dockerfile ARG to prove the --build-arg channel works.
const http = require("http");

const PORT = process.env.PORT || 3000;
const BUILD_STAMP = process.env.BUILD_STAMP || "(no build-arg)";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(
    [
      "Hello from a Stackpad Dockerfile build! 🐳",
      "",
      `path:        ${req.url}`,
      `port:        ${PORT}`,
      `build stamp: ${BUILD_STAMP}`,
      `node:        ${process.version}`,
    ].join("\n") + "\n",
  );
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`dockerfile-build-test listening on 0.0.0.0:${PORT} (build ${BUILD_STAMP})`);
});
