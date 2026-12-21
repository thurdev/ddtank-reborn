import { createHash } from "node:crypto";
import { constants, copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = realpathSync(fileURLToPath(new URL("../", import.meta.url)));
const arg = process.argv[2];
if (!arg || process.argv.length !== 3 || (arg.startsWith("-") && !["--check", "--list-assets"].includes(arg))) throw Error("Use --check, --list-assets or a new directory outside the repository");
const list = arg === "--list-assets";
const check = list || arg === "--check";
const target = check ? null : join(realpathSync(dirname(resolve(arg))), basename(resolve(arg)));
if (target) {
  const rel = relative(root, target);
  if (existsSync(target) || (!isAbsolute(rel) && !/^\.\.[\\/]/.test(rel))) throw Error("Expected new external directory");
}
const game = "apps/client/src/game";
const art = "apps/client/public/assets";
const merged = "vendor/_assets/merged";
const flash = "vendor/DDTank41/Source Flash/FlashSV1";

// Reject junctions in parent directories too, before opening either input manifest.
function input(path) {
  let file = root;
  for (const part of path.split("/")) {
    file = join(file, part);
    if (lstatSync(file).isSymbolicLink()) throw Error("Unexpected link: " + file);
  }
  return file;
}
const modules = new Set(["all.ts"]);
const entry = readFileSync(input(game+"/all.ts"), "utf8");
for (const [, id] of entry.matchAll(/^import ["']\.\/([^"']+)["']/gm)) modules.add(id+".ts");
const index = JSON.parse(readFileSync(input(art+"/index.json"), "utf8"));
if (!Array.isArray(index) || !index.includes("flash/loading") || !index.includes("flash/ui/vietnam/swf/hall") ||
    index.some(id => typeof id !== "string" || !/^(flash|resource)\//.test(id) || id.split("/").some(s => !s || s.startsWith(".") || /[\\:\r\n]/.test(s)))) {
  throw Error("Invalid or incomplete Pixi asset index");
}
const libraries = new Set(index);
function includeArt(path) {
  if (path === "index.json" || /^resource\/sound\/[\w-]+\.mp3$/.test(path)) return true;
  const match = path.match(/^(.+)\/(?:library\.json|(?:images|morphshapes|shapes|texts)\/\d+(?:[._][^/]+)?\.(?:png|jpg)|sounds\/-?\d+(?:[._][^/]+)?\.(?:mp3|wav|flv))$/);
  return match && libraries.has(match[1]);
}
const filters = new Map([
  [game, path => modules.has(path)],
  [art, includeArt],
  [merged, path => /^(?:image\/.+\.(?:png|jpg|gif)|image\/(?:weekly\/weeklyInfo|title\/title)\.xml|image\/map\/\d+\/dead\.map|flash\/characterdefine\.xml|partical\/config\.xml|crossdomain\.xml)$/i.test(path)],
  [flash, path => /^(?:(?:config|characterdefine|partical|particallite|crossdomain|md5)\.xml|ui\/vietnam\/(?:(?:language|movingnotification|zhancode)\.txt|levelreward\.xml|xml\/(?:[\w-]+\.xml|xml\.png)|img\/(?:(?:trainer\/)?(?:consortia|church|campaignlab|auction|active|hotwell|dungeon|roomlist|tofflist)\.jpg|trainer\/character\/(?:male|female)\.png)))$/i.test(path)],
]);
const selected = new Set();
function visit(base, sub, filter) {
  const dir = join(root, base, sub);
  if (lstatSync(dir).isSymbolicLink()) throw Error("Unexpected link: " + dir);
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (/^\.|[\x00-\x1f\\:]|[. ]$|(?:^|[._ -])(?:node_modules|local|bak|backup|personal|pessoal|secrets?|credentials?|env|tmp)(?:[._ -]|$)/i.test(item.name) || item.isSymbolicLink()) continue;
    // Exported chat and screenshot button artwork also contains these words.
    if (/^(private|screenshots?)(?:[._ -]|$)/i.test(item.name)) continue;
    const path = sub + item.name;
    if (item.isDirectory()) visit(base, path + "/", filter);
    else if (item.isFile() && filter(path)) selected.add(base + "/" + path);
  }
}
for (const [base, filter] of filters) {
  input(base);
  const count = selected.size;
  visit(base, "", filter);
  console.error(base, selected.size - count);
}
for (const path of [...Array.from(modules, id => game+"/"+id), flash+"/config.xml", flash+"/ui/vietnam/xml/xml.png",
  merged+"/flash/characterdefine.xml", art+"/flash/loading/library.json", art+"/flash/ui/vietnam/swf/hall/library.json",
  ...index.map(id => art+"/"+id+"/library.json")]) {
  if (!selected.has(path)) throw Error("Missing or incorrect case: " + path);
}
if (list) {
  for (const path of [...selected].sort()) if (!path.startsWith(game+"/")) console.log(path);
}
if (target) {
  mkdirSync(target, { mode: 0o700 });
  const manifest = [];
  for (const path of [...selected].sort()) {
    const dest = join(target, path);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(join(root, path), dest, constants.COPYFILE_EXCL);
    const hash = createHash("sha256").update(readFileSync(dest)).digest("hex");
    manifest.push(hash+"  "+path+"\n");
  }
  writeFileSync(join(target, "pixi-private.sha256"), manifest.join(""));
}
