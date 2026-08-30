import express from "express";
import { createServer } from "http";
import path from "path";
import fs from "fs";

// Use process.cwd() to resolve paths so the server bundle can be emitted
// as CommonJS without referencing `import.meta` or `__dirname` directly.
const PROJECT_ROOT = process.cwd();

async function startServer() {
  const app = express();
  // Create an HTTP server that intercepts raw requests before Express
  // tries to parse/route them. This allows us to reject or sanitize
  // requests containing malformed percent-encodings (e.g. "%VITE_...")
  // so Express does not attempt to decode them and crash.
  const server = createServer((req, res) => {
    try {
      // If the raw URL contains percent signs that look like env placeholders,
      // reject early with 400 to avoid decode errors inside Express.
      if (req.url && req.url.includes("%")) {
        res.writeHead(400);
        res.end();
        return;
      }

      app(req, res);
    } catch (err) {
      res.writeHead(500);
      res.end();
    }
  });

  // Reject malformed URLs early to avoid server crashes when Express
  // attempts to decode invalid percent-encodings (e.g. "%VITE_...").
  app.use((req, res, next) => {
    try {
      // decodeURIComponent will throw for malformed sequences
      decodeURIComponent(req.path);
      next();
    } catch (err) {
      res.status(400).end();
    }
  });

  // Serve static files from dist/public in production. Using `process.cwd()`
  // keeps behavior consistent when running the bundled server from the
  // project root (e.g., `node dist/index.js`).
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(PROJECT_ROOT, "dist", "public")
      : path.resolve(PROJECT_ROOT, "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes.
  // Read and sanitize placeholders so the served HTML doesn't contain
  // unresolved %VITE_*% tokens that cause the browser to request
  // literal percent-encoded paths.
  app.get("*", (_req, res) => {
    try {
      const indexPath = path.join(staticPath, "index.html");
      let html = fs.readFileSync(indexPath, "utf-8");
      // Remove unresolved Vite placeholders (replace with empty string)
      html = html.replace(/%VITE_ANALYTICS_ENDPOINT%/g, "");
      html = html.replace(/%VITE_ANALYTICS_WEBSITE_ID%/g, "");
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    } catch (err) {
      res.status(500).end();
    }
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
