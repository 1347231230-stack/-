import test from 'node:test';
import assert from 'node:assert/strict';
import { getAvailableSlots, getShanghaiNow, saveReservation, timeSlots, validateReservation } from '../src/utils/reservation.js';

const now = { date: '2026-11-22', time: '18:00' };
const valid = { date: '2026-11-23', time: '18:00', name: '体验用户', phone: '13800000000', guests: '2', note: '' };

test('上海时区正确跨过 UTC 日期边界', () => {
  assert.deepEqual(getShanghaiNow(new Date('2026-11-21T17:30:00Z')), { date: '2026-11-22', time: '01:30' });
});

test('当天排除已过和正好到点的时段，未来日期保留全部时段', () => {
  assert.deepEqual(getAvailableSlots('2026-11-22', now), ['18:30', '19:00', '19:30', '20:00']);
  assert.deepEqual(getAvailableSlots('2026-11-23', now), timeSlots);
  assert.deepEqual(getAvailableSlots('2026-11-21', now), []);
  assert.deepEqual(getAvailableSlots('2026-11-22', { ...now, time: '20:00' }), []);
});

test('提交时重新拒绝已过时段及营业时间外的时段', () => {
  assert.equal(validateReservation(valid, now), '');
  assert.match(validateReservation({ ...valid, date: now.date }, now), /时段已不可选/);
  assert.match(validateReservation({ ...valid, time: '16:00' }, now), /时段已不可选/);
});

test('拒绝空白称呼、无效手机号和人数', () => {
  assert.match(validateReservation({ ...valid, name: '   ' }, now), /称呼/);
  assert.match(validateReservation({ ...valid, phone: '123' }, now), /手机号码/);
  assert.match(validateReservation({ ...valid, guests: '0' }, now), /人数/);
});

test('浏览器允许存储时保存数据，存储被禁用时返回失败', () => {
  let record;
  assert.equal(saveReservation(valid, () => ({ setItem(key, value) { record = { key, data: JSON.parse(value) }; } })), true);
  assert.equal(record.key, 'sanye-reservation');
  assert.equal(record.data.name, valid.name);
  assert.ok(record.data.savedAt);
  assert.equal(saveReservation(valid, () => { throw new Error('存储不可用'); }), false);
});
