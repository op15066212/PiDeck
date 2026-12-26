import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const require = createRequire(import.meta.url);

test("打包清单保留 proper-lockfile 启动时需要的 graceful-fs", () => {
	const manifest = JSON.parse(readFileSync("package.json", "utf8"));
	const { packages } = JSON.parse(readFileSync("package-lock.json", "utf8"));
	const spec = manifest.dependencies["graceful-fs"];
	assert.ok(spec, "不能只靠开发目录里提升的传递依赖");
	assert.equal(packages[""].dependencies["graceful-fs"], spec);
	const locked = packages["node_modules/graceful-fs"];
	assert.notEqual(locked.dev, true);
	const fromLockfile = createRequire(require.resolve("proper-lockfile"));
	assert.equal(fromLockfile("graceful-fs/package.json").version, locked.version);
});

test("使用实际安装的文件锁：拒绝重复获取，释放后可以再次获取", (t) => {
	const lockfile = require("proper-lockfile");
	const dir = mkdtempSync(join(tmpdir(), "pideck-lock-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const file = join(dir, "settings.json");
	writeFileSync(file, "{}");
	const release = lockfile.lockSync(file);
	try {
		assert.throws(() => lockfile.lockSync(file), { code: "ELOCKED" });
	} finally {
		release();
	}
	const releaseAgain = lockfile.lockSync(file);
	releaseAgain();
	assert.equal(lockfile.checkSync(file), false);
});
