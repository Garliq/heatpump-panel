const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const root = path.join(__dirname, "..");
const pkg = require("../package.json");
const manifest = require("../hacs.json");
const build = (cwd, ...args) => spawnSync(process.execPath, [path.join(cwd, "build.cjs"), ...args], { cwd, encoding: "utf8" });

test("HACS artifact is self-contained and exposes the packaged version", () => {
  assert.equal(manifest.filename, `${pkg.name}.js`);
  const elements = new Map();
  const ctx = vm.createContext({ HTMLElement: class {}, window: {}, customElements: {
    get: name => elements.get(name), define: (name, value) => elements.set(name, value),
  } });
  vm.runInContext(fs.readFileSync(path.join(root, manifest.filename), "utf8"), ctx);
  assert.equal(ctx.window.customCards.length, 1);
  assert.equal(ctx.window.customCards[0].version, pkg.version);
  assert.equal(ctx.window.customCards[0].type, pkg.name);
  assert.equal(pkg.license, "GPL-3.0-only");
  assert.ok(fs.readFileSync(path.join(root, manifest.filename), "utf8").includes(fs.readFileSync(path.join(root, "LICENSE"), "utf8").replace(/\r\n/g, "\n").trim()));
  assert.ok(elements.has(pkg.name));
  assert.ok(elements.has(`${pkg.name}-editor`));
});

test("release check accepts only a tag matching the package version", () => {
  assert.equal(build(root, "--check", "--tag", `v${pkg.version}`).status, 0);
  const rejected = build(root, "--check", "--tag", "v999.0.0");
  assert.notEqual(rejected.status, 0);
  assert.match(rejected.stderr, /Release tag must be/);
  assert.notEqual(build(root, "--check", "--tag", "v0.1.0-beta.1").status, 0);
});

test("release check detects stale and missing bundles without rewriting them", t => {
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "hpp-distribution-"));
  t.after(() => fs.rmSync(fixture, { recursive: true, force: true }));
  for (const file of ["build.cjs", "package.json", "hacs.json", "LICENSE", "src"]) {
    fs.cpSync(path.join(root, file), path.join(fixture, file), { recursive: true });
  }
  const bundle = path.join(fixture, manifest.filename);
  assert.notEqual(build(fixture, "--check").status, 0);
  assert.equal(fs.existsSync(bundle), false);
  assert.equal(build(fixture).status, 0);
  const original = fs.readFileSync(bundle, "utf8");
  fs.appendFileSync(path.join(fixture, "src", "monitor-source.js"), "\n// Changed source\n");
  assert.notEqual(build(fixture, "--check").status, 0);
  assert.equal(fs.readFileSync(bundle, "utf8"), original);
  assert.equal(build(fixture).status, 0);
  assert.equal(build(fixture, "--check").status, 0);
  assert.notEqual(fs.readFileSync(bundle, "utf8"), original);
});
