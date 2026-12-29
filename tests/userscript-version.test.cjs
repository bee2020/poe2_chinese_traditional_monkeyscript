const assert = require('node:assert/strict');
const { prepareUserscript } = require('../scripts/userscript-version.cjs');

const base = '1.3.2';
const source = translation => [
    '// ==UserScript==',
    '// @version      1.3.2',
    '// ==/UserScript==',
    'const text = ' + JSON.stringify(translation) + ';',
    ''
].join('\n');
const today = new Date('2026-12-29T16:00:00Z'); // 北京时间 12 月 30 日零点
const tomorrow = new Date('2026-12-30T16:00:00Z');
const build = (prev, text, now = today, version = base) =>
    prepareUserscript(prev, source(text), version, now);

const initial = build(null, '生命');
assert.equal(initial.version, base);
const first = build(initial.script, '最大生命');
assert.equal(first.version, '1.3.2.20261230');
assert.ok(first.script.startsWith(first.meta));
assert.ok(!first.meta.includes('最大生命'));
assert.deepEqual(build(first.script.replace(/\n/g, '\r\n'), '最大生命', tomorrow), first);
const second = build(first.script, '最大生命值');
assert.equal(second.version, '1.3.2.20261230.1');
assert.equal(build(second.script, '生命').version, '1.3.2.20261230.2');
const next = build(second.script, '生命', tomorrow);
assert.equal(next.version, '1.3.2.20261231');
assert.equal(build(next.script, '最大生命', today).version, '1.3.2.20261231.1');
assert.equal(build(next.script, '生命', tomorrow, '1.3.3').version, '1.3.3');
assert.equal(build(next.script, '生命', tomorrow, '1.3.10').version, '1.3.10');
assert.throws(() => build(next.script, '生命', tomorrow, '1.3.1'), /降级/);
assert.throws(() => build('invalid', '生命'), /元数据/);

console.log('✅ 油猴版本验证通过（北京时间、重复构建、同日修订、跨日、功能升版和降级保护）');
