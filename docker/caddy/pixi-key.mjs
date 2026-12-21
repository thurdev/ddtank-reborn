import { readFileSync, writeFileSync } from "node:fs";

const modulus = process.env.PIXI_PUBLIC_MODULUS;
if (!/^[A-Za-z0-9+/]{171}=$/.test(modulus ?? "")) throw Error("Invalid PIXI_PUBLIC_MODULUS");
const paths = ["ddt/DDT.ts", "register/LoginUtils.ts", "register/view/MainFigureView.ts"];
for (const path of paths) {
  const file = "apps/client/src/game/" + path;
  const src = readFileSync(file, "utf8");
  const pattern = /"[A-Za-z0-9+/]{171}="/g;
  if (src.match(pattern)?.length !== 1 || !src.includes('"AQAB"')) throw Error("Check login key in " + path);
  writeFileSync(file, src.replace(pattern, JSON.stringify(modulus)));
}
