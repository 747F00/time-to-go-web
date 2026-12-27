// Serves `out/` the way GitHub Pages does: directory indexes, trailing-slash
// redirects, and 404.html for unknown paths.
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";

const output = new URL("../out/", import.meta.url);
const contentTypes = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  let file = new URL(`.${pathname}`, output);
  let status = 200;

  const stats = await stat(file).catch(() => null);
  if (stats?.isDirectory()) {
    if (!pathname.endsWith("/")) {
      response.writeHead(301, { Location: `${pathname}/` }).end();
      return;
    }
    file = new URL("index.html", file);
  }

  let body = await readFile(file).catch(() => null);
  if (body === null) {
    status = 404;
    file = new URL("404.html", output);
    body = await readFile(file);
  }

  const type = contentTypes[extname(file.pathname)] ?? "application/octet-stream";
  response.writeHead(status, { "Content-Type": type }).end(body);
});

server.listen(4173, "127.0.0.1");
