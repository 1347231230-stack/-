export const timeSlots = ['11:30', '12:00', '12:30', '13:00', '13:30', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];

// 日期与营业时段统一按上海时区计算，不依赖浏览器所在时区。
export function getShanghaiNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return { date: `${values.year}-${values.month}-${values.day}`, time: `${values.hour}:${values.minute}` };
}

export function getAvailableSlots(date, now = getShanghaiNow()) {
  if (!date || date < now.date) return [];
  return timeSlots.filter(time => date !== now.date || time > now.time);
}

export function validateReservation(data, now = getShanghaiNow()) {
  if (!data.date || data.date < now.date || !getAvailableSlots(data.date, now).includes(data.time)) {
    return '这个时段已不可选，请重新选择日期和时间。';
  }
  if (!data.name?.trim()) return '请填写您的称呼。';
  if (!/^1[3-9][0-9]{9}$/.test(data.phone)) return '请输入有效的 11 位中国大陆手机号码。';
  if (!['1', '2', '3', '4', '5', '6', '7'].includes(data.guests)) return '请选择用餐人数。';
  return '';
}

export function saveReservation(data, getStorage = () => window.localStorage) {
  try {
    getStorage().setItem('sanye-reservation', JSON.stringify({ ...data, savedAt: new Date().toISOString() }));
    return true;
  } catch {
    return false;
  }
}
