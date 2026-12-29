// On Windows, `next build` exports prefetch data as __next.contact/__PAGE__.txt, but the
// browser requests __next.contact.__PAGE__.txt and gets a 404. Copy each file to that name.
// Does nothing where the export is already flat.
import fs from "node:fs";
import path from "node:path";

const outDir = "out";
let copied = 0;

for (const entry of fs.readdirSync(outDir, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const parts = path.relative(outDir, path.join(entry.parentPath, entry.name)).split(path.sep);
  const start = parts.findIndex((part) => part.startsWith("__next."));
  if (start === -1 || start === parts.length - 1) continue;
  const target = path.join(outDir, ...parts.slice(0, start), parts.slice(start).join("."));
  fs.copyFileSync(path.join(outDir, ...parts), target);
  copied++;
}

// Files under _next/static have a content hash in their name, so browsers can keep them for good.
fs.writeFileSync(
  path.join(outDir, "_next", "static", ".htaccess"),
  `<IfModule mod_headers.c>
  Header unset Expires
  Header set Cache-Control "public, max-age=31536000, immutable"
</IfModule>
`,
);

console.log(`fix-export-paths: ${copied} prefetch files copied`);
