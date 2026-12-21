import { strict as assert } from "node:assert";
import { randomBytes } from "node:crypto";
import http from "node:http";
import https from "node:https";

const { SITE_URL: site, CLIENT_URL: client, ADMIN_URL: admin, WS_URL: ws, PIXI_PUBLIC_MODULUS: modulus } = process.env;
assert(site && client && admin && ws && modulus, "Use node --env-file=.env.pixi scripts/check-pixi.mjs");
async function get(url, type, cors = false) {
  const r = await fetch(url, { headers: { Origin: client }, signal: AbortSignal.timeout(30000) });
  assert.equal(r.status, 200, url);
  assert.match(r.headers.get("content-type") ?? "", type, url);
  assert(!r.headers.has("x-placeholder"), url);
  if (cors) {
    const origin = r.headers.get("access-control-allow-origin");
    assert(origin === client || (cors === "static" && origin === "*"), "CORS " + url);
  }
  return r;
}
assert((await (await get(site+"/healthz", /json/)).json()).ok);
const { game } = await (await get(site+"/api/public/config", /json/)).json();
assert.equal(game.pixiUrl, client+"/");
assert.equal(game.wsUrl, ws);
assert.equal(game.flashvars.config, site+"/flash/config.xml");
assert((await (await get(game.flashvars.config, /xml/, true)).text()).includes(site+"/request/"));
await get(site+"/resource/flash/characterdefine.xml", /xml/, "static");
const channels = await (await get(site+"/api/public/channels", /json/)).json();
assert(channels.some(c => c.wsUrl === ws && c.state === 2), "No open local channel");
console.log("OK API, config, resources, CORS, channel");
for (const url of [site, admin, client, client+"/avatar.html"]) {
  const html = await (await get(url, /html/)).text();
  assert.match(html, /<script[^>]*src=/, url);
  if (url !== client) continue;
  const refs = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g)];
  let found = false;
  for (const [,ref] of refs) {
    const js = await (await get(client+ref, /javascript/)).text();
    if (js.includes(modulus)) found = true;
  }
  assert(found, "Client public key missing in JS");
}
const index = await (await get(client+"/art/index.json", /json/)).json();
for (const id of ["flash/loading", "flash/ui/vietnam/swf/hall"]) {
  assert(index.includes(id));
  await (await get(client+"/art/"+id+"/library.json", /json/)).json();
}
console.log("OK site, admin, client, avatar, public key, art");
await new Promise((resolve, reject) => {
  const url = new URL(ws.replace(/^ws/, "http"));
  const req = (url.protocol === "https:" ? https : http).get(url, { headers: {
    Origin: client, Connection: "Upgrade", Upgrade: "websocket",
    "Sec-WebSocket-Version": "13", "Sec-WebSocket-Key": randomBytes(16).toString("base64"),
  }});
  req.setTimeout(15000, () => req.destroy(Error("WebSocket timeout")));
  req.on("error", reject);
  req.on("response", r => { r.resume(); reject(Error("WebSocket HTTP " + r.statusCode)); });
  req.on("upgrade", (r, socket) => { socket.destroy(); resolve(); });
});
console.log("OK WebSocket upgrade");
