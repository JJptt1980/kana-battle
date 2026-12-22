const test = require('node:test'); const assert = require('node:assert');
const { KANA, KATA, calcDamage } = require('../rules.js');
test('平假名 46 個、羅馬拼音不重複', () => { assert.strictEqual(KANA.length, 46); assert.strictEqual(new Set(KANA.map(k => k.r)).size, 46); });
test('片假名對得上', () => { assert.strictEqual(KATA[0].k, 'ア'); assert.strictEqual(KATA[45].k, 'ン'); assert.strictEqual(KATA[1].r, 'i'); });
test('普攻 15', () => assert.strictEqual(calcDamage({}), 15));
test('連打 40', () => assert.strictEqual(calcDamage({ rush: true }), 40));
test('大絕 70，大絕優先於連打', () => { assert.strictEqual(calcDamage({ ult: true }), 70); assert.strictEqual(calcDamage({ ult: true, rush: true }), 70); });
test('能力加倍 buff×2', () => { assert.strictEqual(calcDamage({ buff: 2 }), 30); assert.strictEqual(calcDamage({ ult: true, buff: 2 }), 140); });
test('一打三：3 次大絕＋2 次連打＋普攻打得死 150 血', () => assert.ok(3 * calcDamage({ ult: true }) >= 150));
