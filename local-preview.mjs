import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { handler } = require("./netlify/functions/sodion-performance.js");

await loadEnv(".env.local");
await loadEnv(".env");

const root = new URL(".", import.meta.url).pathname;
const port = Number(process.env.PORT || 4288);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${port}`);

    if (url.pathname === "/api/sodion-performance") {
      const result = await handler({
        httpMethod: req.method,
        queryStringParameters: Object.fromEntries(url.searchParams.entries()),
      });
      res.writeHead(result.statusCode, result.headers);
      res.end(result.body || "");
      return;
    }

    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const filePath = join(root, pathname);
    const data = await readFile(filePath);
    res.writeHead(200, { "Content-Type": mime[extname(filePath)] || "application/octet-stream" });
    res.end(data);
  } catch (error) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`Sodion dashboard preview: http://127.0.0.1:${port}`);
});

async function loadEnv(path) {
  try {
    const text = await readFile(path, "utf-8");
    text.split(/\r?\n/).forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;
      const index = trimmed.indexOf("=");
      if (index === -1) return;
      const key = trimmed.slice(0, index).trim();
      const value = trimmed.slice(index + 1).trim();
      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    });
  } catch {
    // Local env files are optional.
  }
}
