import { randomBytes, generateKeyPairSync } from "node:crypto";
import { writeFileSync } from "node:fs";

const [site, client, admin] = process.argv.slice(2);
const local = site === "--local" && !client && !admin;
const domains = [site, client, admin];
if (!local && (new Set(domains).size !== 3 || domains.some(d =>
  !d || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(d)))) {
  throw Error("Use --local or three distinct DNS names: site client admin");
}
const hex = () => randomBytes(32).toString("hex");
// Same legacy wire format as apps/api/scripts/gen-rsa-key.ts.
const key = generateKeyPairSync("rsa", { modulusLength: 1024 }).privateKey.export({ format: "jwk" });
const fields = { Modulus:"n", Exponent:"e", P:"p", Q:"q", DP:"dp", DQ:"dq", InverseQ:"qi", D:"d" };
const base64 = name => Buffer.from(key[name], "base64url").toString("base64");
const xml = Object.entries(fields).map(([tag,k]) => "<"+tag+">"+base64(k)+"</"+tag+">").join("");
const config = {
  SITE_ADDRESS: local ? ":80" : site,
  CLIENT_ADDRESS: local ? ":8082" : client,
  ADMIN_ADDRESS: local ? ":8081" : admin,
  SITE_URL: local ? "http://localhost:18080" : "https://" + site,
  CLIENT_URL: local ? "http://localhost:18082" : "https://" + client,
  ADMIN_URL: local ? "http://localhost:18081" : "https://" + admin,
  PUBLIC_HOST: local ? "localhost" : site,
  WS_URL: local ? "ws://localhost:18080/ws" : "wss://" + site + "/ws",
  HTTP_BIND: local ? "127.0.0.1:18080" : "80",
  HTTPS_BIND: local ? "127.0.0.1:18443" : "443",
  POSTGRES_PASSWORD: hex(), ADMIN_TOKEN: hex(), JWT_SECRET: hex(),
  PIXI_PUBLIC_MODULUS: base64("n"),
  RSA_PRIVATE_KEY: "<RSAKeyValue>" + xml + "</RSAKeyValue>",
};
writeFileSync(".env.pixi", Object.entries(config).map(([k,v]) => k+"="+v+"\n").join(""), {flag:"wx",mode:0o600});
console.log("Created .env.pixi (private). Site " + config.SITE_URL);
