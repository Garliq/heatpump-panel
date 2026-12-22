const { spawn } = require("node:child_process");
const { mkdtempSync, createReadStream } = require("node:fs");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { once } = require("node:events");
const http = require("node:http");
const assert = require("node:assert/strict");
const routes = {
  "/": [path.join(__dirname, "fixture.html"), "text/html; charset=utf-8"],
  "/heatpump-panel.js": [path.join(__dirname, "../heatpump-panel.js"), "text/javascript; charset=utf-8"],
};
async function main() {
  const server = http.createServer((req, res) => {
    const file = routes[req.url];
    if (!file) return res.writeHead(404).end();
    res.setHeader("Content-Type", file[1]);
    createReadStream(file[0]).pipe(res);
  }).listen(0, "127.0.0.1");
  await once(server, "listening");
  const chrome = process.env.HPP_TEST_CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";
  const port = server.address().port;
  const profile = mkdtempSync(path.join(tmpdir(), "hpp-test-"));
  const proc = spawn(chrome, ["--headless", "--no-first-run", "--disable-gpu",
    "--disable-background-networking", "--no-default-browser-check", "--dump-dom",
    "--virtual-time-budget=5000", "--user-data-dir=" + profile, "http://127.0.0.1:" + port],
  { windowsHide: true });
  let html = "", stderr = "";
  proc.stdout.on("data", chunk => html += chunk);
  proc.stderr.on("data", chunk => stderr += chunk);
  const timeout = setTimeout(() => proc.kill(), 18000);
  try {
    const [exit] = await once(proc, "close");
    assert.equal(exit, 0, stderr);
    const result = html.match(/<output id="result">([\s\S]*?)<\/output>/)?.[1];
    assert.equal(result, "PASS");
    console.log("Chrome: animations, tabs, history, schedule, energy refresh and editor passed.");
  } finally { clearTimeout(timeout); server.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
