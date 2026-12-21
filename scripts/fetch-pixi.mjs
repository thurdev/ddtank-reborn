import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { createReadStream, createWriteStream, lstatSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const {tag, parts} = JSON.parse(readFileSync(new URL("./pixi-assets.json", import.meta.url)));
const source = process.argv[2];
if (source && (source !== "--from" || !process.argv[3] || process.argv.length !== 4)) {
  throw Error("Use node scripts/fetch-pixi.mjs [--from pasta-de-arquivos]");
}
const destinations = [
  "apps/client/public/assets",
  "vendor/_assets/merged",
  "vendor/DDTank41/Source Flash/FlashSV1",
];
function checkTargets() {
  for (const rel of destinations) {
    let path = root;
    for (const part of rel.split("/")) {
      path = join(path, part);
      const entry = lstatSync(path, {throwIfNoEntry:false});
      if (!entry) break;
      if (entry.isSymbolicLink() || !entry.isDirectory() || path === join(root, rel)) {
        throw Error("Destino ocupado ou redirecionado. Preserve o conteúdo e use um clone limpo: " + path);
      }
    }
  }
}
checkTargets();
execFileSync("tar", ["--version"], {stdio:"ignore"});
const temp = mkdtempSync(join(root, ".tmp_pixi_"));
try {
  for (const {name, bytes, sha256} of parts) {
    if (!/^pixi-\d+\.tar\.gz$/.test(name)) throw Error("Nome de pacote inválido");
    const archive = source ? resolve(process.argv[3], name) : join(temp, name);
    console.log(name, Math.ceil(bytes / 1048576), "MiB");
    if (!source) {
      const url = "https://github.com/thurdev/ddtank-reborn/releases/download/"+tag+"/"+name;
      const res = await fetch(url, {signal: AbortSignal.timeout(3600000)});
      if (!res.ok || !res.body) throw Error("HTTP " + res.status + " em " + url);
      await pipeline(res.body, createWriteStream(archive, {flags:"wx"}));
    }
    if (statSync(archive).size !== bytes) throw Error("Tamanho incorreto: " + name);
    const hash = createHash("sha256");
    for await (const chunk of createReadStream(archive)) hash.update(chunk);
    if (hash.digest("hex") !== sha256) throw Error("SHA-256 incorreto: " + name);
    // Only extract exact, pinned release bytes, even for an offline installation.
    execFileSync("tar", ["-xzf", archive, "-C", temp], {stdio:"inherit"});
    if (!source) rmSync(archive);
  }
  for (const rel of destinations) {
    if (!statSync(join(temp, rel)).isDirectory()) throw Error("Pacote incompleto: " + rel);
  }
  checkTargets();
  for (const rel of destinations) {
    mkdirSync(dirname(join(root, rel)), {recursive:true});
    renameSync(join(temp, rel), join(root, rel));
  }
  console.log("Recursos instalados. Confira com node scripts/pack-pixi.mjs --check");
} finally {
  rmSync(temp, {recursive:true, force:true});
}
