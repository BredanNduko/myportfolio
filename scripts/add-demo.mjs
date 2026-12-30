// Copies the demo build of another project into public/demo/<slug>/.
//   node scripts/add-demo.mjs pos ../POS/client/dist-demo
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [slug, source] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(slug ?? "") || !existsSync(join(source ?? "", "index.html"))) {
  console.error("Usage: node scripts/add-demo.mjs <slug> <folder with an index.html>");
  process.exit(1);
}

const target = join("public/demo", slug);
rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true });

// The demos load their files from the folder they are in, so /demo/pos has to become /demo/pos/.
const page = join(target, "index.html");
const addSlash =
  '<script>if(!/\\/$|\\.html$/.test(location.pathname))location.replace(location.pathname+"/"+location.search+location.hash)</script>';
writeFileSync(
  page,
  readFileSync(page, "utf8").replace(/<head[^>]*>/i, (tag) => tag + addSlash),
);
console.log(`Added ${target}`);
