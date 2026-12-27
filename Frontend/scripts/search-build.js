import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createServer } from "vite";
import { previousProductPaths, publicPaths, siteOrigin } from "../src/searchPages.js";

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  publicPaths.map(path => `  <url><loc>${siteOrigin}${path}</loc></url>`).join("\n") +
  "\n</urlset>\n";

export function searchBuild() {
  return {
    name: "prerender-search-pages",
    enforce: "post",
    configureServer(server) {
      server.middlewares.use("/sitemap.xml", (_req, res) => {
        res.setHeader("Content-Type", "application/xml; charset=utf-8");
        res.end(sitemap);
      });
    },
    async writeBundle({ dir }) {
      const template = await readFile(join(dir, "index.html"), "utf8");
      const server = await createServer({
        configFile: false,
        appType: "custom",
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      });
      try {
        const { renderPage } = await server.ssrLoadModule("/scripts/render-page.jsx");
        // Keep old bookmarks loadable without listing a second URL in the sitemap.
        for (const path of [...publicPaths, ...previousProductPaths.keys()]) {
          const { head, body } = await renderPage(path);
          const file = join(dir, path === "/" ? "index.html" : path.slice(1) + ".html");
          await mkdir(dirname(file), { recursive: true });
          await writeFile(file, template
            .replace("</head>", () => head + "\n</head>")
            .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`));
        }
        await writeFile(join(dir, "sitemap.xml"), sitemap);
      } finally {
        await server.close();
      }
    },
  };
}
