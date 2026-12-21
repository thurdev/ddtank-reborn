import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { createHash } from "node:crypto";

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "ddt-pixi-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const run = (cwd, ...args) => execFileSync(process.execPath, args, { cwd, stdio: "pipe" });

test("offline installer verifies hashes before extraction and preserves existing assets", t => {
  const cwd = fixture(t);
  const paths = ["apps/client/public/assets", "vendor/_assets/merged", "vendor/DDTank41/Source Flash/FlashSV1"];
  const files = join(cwd, "input");
  for (const dir of paths) {
    mkdirSync(join(files, dir), { recursive: true });
    writeFileSync(join(files, dir, "check.txt"), "ok");
  }
  const name = "pixi-01.tar.gz";
  execFileSync("tar", ["-czf", join(cwd, name), "-C", files, "apps", "vendor"]);
  const archive = readFileSync(join(cwd, name));
  const part = { name, bytes: archive.length, sha256: createHash("sha256").update(archive).digest("hex") };
  mkdirSync(join(cwd, "scripts"));
  copyFileSync(new URL("./fetch-pixi.mjs", import.meta.url), join(cwd, "scripts/fetch-pixi.mjs"));
  writeFileSync(join(cwd, "scripts/pixi-assets.json"), JSON.stringify({ tag: "test", parts: [part] }));
  const install = () => run(cwd, "scripts/fetch-pixi.mjs", "--from", cwd);
  writeFileSync(join(cwd, name), Buffer.alloc(archive.length));
  assert.throws(install, /SHA-256 incorreto/);
  writeFileSync(join(cwd, name), archive);
  install();
  assert.throws(install, /Destino ocupado/);
  for (const dir of paths) assert.equal(readFileSync(join(cwd, dir, "check.txt"), "utf8"), "ok");
});

test("init generates isolated configuration once and embeds only the public value", t => {
  const cwd = fixture(t);
  copyFileSync(new URL("./init-pixi.mjs", import.meta.url), join(cwd, "init.mjs"));
  assert.throws(() => run(cwd, "init.mjs", "invalid"));
  run(cwd, "init.mjs", "--local");
  const file = join(cwd, ".env.pixi");
  const env = parseEnv(readFileSync(file, "utf8"));
  assert.equal(env.HTTP_BIND, "127.0.0.1:18080");
  assert.equal(env.PIXI_PUBLIC_MODULUS, env.RSA_PRIVATE_KEY.match(/<Modulus>(.*?)<\/Modulus>/)[1]);
  assert.throws(() => run(cwd, "init.mjs", "--local"));
  assert.equal(parseEnv(readFileSync(file, "utf8")).POSTGRES_PASSWORD, env.POSTGRES_PASSWORD);
});

test("private pack includes required inputs and skips environment, backup and unrelated files", t => {
  const cwd = fixture(t);
  const repo = join(cwd, "repo");
  const dest = join(cwd, "pack");
  const write = (path, content = "sample") => {
    const file = join(repo, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  };
  write("scripts/pack.mjs", readFileSync(new URL("./pack-pixi.mjs", import.meta.url)));
  const art = "apps/client/public/assets/";
  const flash = "vendor/DDTank41/Source Flash/FlashSV1/";
  write("apps/client/src/game/all.ts", 'import "./ddt/DDT";');
  write("apps/client/src/game/ddt/DDT.ts");
  write("apps/client/src/game/Mine.ts");
  write(art+"index.json", '["flash/loading","flash/ui/vietnam/swf/hall"]');
  write(art+"flash/loading/library.json");
  write(art+"flash/loading/images/10_asset.chat.ChannelState_Private.png");
  write(art+"flash/loading/images/portrait.png");
  write(art+"flash/loading/notes.json");
  write(art+"flash/unindexed/library.json");
  write(flash+"ui/vietnam/personal.txt");
  write(flash+"notes.xml");
  write("vendor/_assets/merged/image/backup/1.png");
  write(art+"flash/ui/vietnam/swf/hall/library.json");
  write(flash+"config.xml");
  write(flash+"ui/vietnam/xml/xml.png");
  write("vendor/_assets/merged/flash/characterdefine.xml");
  write("apps/client/src/game/.env.ts");
  write(art+"flash/secret.bak.png");
  write(flash+"2.png");
  write("vendor/_assets/merged/image/private.key");
  assert.throws(() => run(repo, "scripts/pack.mjs", "inside"));
  assert.throws(() => run(repo, "scripts/pack.mjs", "--check", dest));
  run(repo, "scripts/pack.mjs", "--check");
  run(repo, "scripts/pack.mjs", dest);
  const manifest = readFileSync(join(dest, "pixi-private.sha256"), "utf8");
  assert.equal(manifest.trim().split("\n").length, 9);
  assert.match(manifest, /ddt\/DDT\.ts/);
  assert.match(manifest, /ChannelState_Private\.png/);
  assert.doesNotMatch(manifest, /Mine|secret|\.env|2\.png|portrait|notes|unindexed|personal|backup/);
  assert.throws(() => run(repo, "scripts/pack.mjs", dest));
  write(art+"index.json", '["flash/loading","flash/ui/vietnam/swf/hall","flash/../notes"]');
  assert.throws(() => run(repo, "scripts/pack.mjs", "--check"), /Invalid or incomplete/);
});

test("rejects redirected ancestors of a private input", t => {
  const cwd = fixture(t);
  const repo = join(cwd, "repo");
  mkdirSync(join(repo, "scripts"), { recursive: true });
  copyFileSync(new URL("./pack-pixi.mjs", import.meta.url), join(repo, "scripts/pack.mjs"));
  mkdirSync(join(cwd, "other"));
  symlinkSync(join(cwd, "other"), join(repo, "apps"), "junction");
  assert.throws(() => run(repo, "scripts/pack.mjs", "--check"), /Unexpected link/);
});
