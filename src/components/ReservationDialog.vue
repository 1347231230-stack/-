<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue';
import BaseDialog from './BaseDialog.vue';
import { getAvailableSlots, getShanghaiNow, saveReservation, validateReservation } from '../utils/reservation.js';

const isOpen = defineModel({ type: Boolean, default: false });
const now = ref(getShanghaiNow());
const form = reactive({ date: '', guests: '2', time: '', name: '', phone: '', note: '' });
const availableSlots = computed(() => getAvailableSlots(form.date, now.value));
const formError = ref('');
const success = ref(false);
const saved = ref(false);
const summary = ref('');
const successHeading = ref(null);

watch([() => form.date, now], () => {
  if (!availableSlots.value.includes(form.time)) form.time = '';
});

watch(isOpen, (open, previous, onCleanup) => {
  if (!open) return;
  now.value = getShanghaiNow();
  if (!form.date || form.date < now.value.date) form.date = now.value.date;
  success.value = false;
  formError.value = '';
  // 停留在表单期间继续刷新时段，关闭弹窗时自动清理计时器。
  const timer = setInterval(() => { now.value = getShanghaiNow(); }, 30_000);
  onCleanup(() => clearInterval(timer));
});

async function submit() {
  now.value = getShanghaiNow();
  const data = { ...form, name: form.name.trim() };
  formError.value = validateReservation(data, now.value);
  if (formError.value) return;
  saved.value = saveReservation(data);
  summary.value = `${data.name}，${data.date.replaceAll('-', ' / ')} ${data.time}，${data.guests === '7' ? '7 位及以上' : `${data.guests} 位`}。`;
  success.value = true;
  await nextTick();
  successHeading.value?.focus();
}
</script>

<template>
  <BaseDialog id="reservation-dialog" v-model="isOpen" class="reservation-dialog" :label-id="success ? 'reservation-success-title' : 'reservation-title'" close-label="关闭订位窗口">
    <div v-if="!success" class="reservation-form-view">
      <p class="section-kicker">好时光，值得提前留一席</p>
      <h2 id="reservation-title">与山野约一餐</h2>
      <p class="dialog-note">这是订位演示，信息仅保存在当前浏览器，不会发送至餐厅。</p>
      <form id="reservation-form" @submit.prevent="submit">
        <div class="form-row">
          <label for="reservation-date">用餐日期<input id="reservation-date" v-model="form.date" type="date" name="date" :min="now.date" required></label>
          <label for="reservation-guests">用餐人数<select id="reservation-guests" v-model="form.guests" name="guests" required><option value="2">2 位</option><option value="1">1 位</option><option value="3">3 位</option><option value="4">4 位</option><option value="5">5 位</option><option value="6">6 位</option><option value="7">7 位及以上</option></select></label>
        </div>
        <label for="reservation-time">到店时间<select id="reservation-time" v-model="form.time" name="time" :disabled="availableSlots.length === 0" required><option value="">请选择时间</option><option v-for="time in availableSlots" :key="time" :value="time">{{ time }}</option></select></label>
        <p v-if="availableSlots.length === 0" class="form-error" role="status">当前日期没有可选时段，请选择其他日期。</p>
        <div class="form-row">
          <label for="reservation-name">您的称呼<input id="reservation-name" v-model="form.name" name="name" autocomplete="name" placeholder="怎么称呼您" maxlength="30" required></label>
          <label for="reservation-phone">手机号码<input id="reservation-phone" v-model="form.phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 位手机号码" pattern="1[3-9][0-9]{9}" title="请输入有效的 11 位中国大陆手机号码" required></label>
        </div>
        <label for="reservation-note">特别需求 <span class="optional">（选填）</span><textarea id="reservation-note" v-model="form.note" name="note" placeholder="如食物过敏、儿童座椅等" rows="2" maxlength="200"></textarea></label>
        <p v-if="formError" id="form-error" class="form-error" role="alert">{{ formError }}</p>
        <button type="submit" class="button button-green form-submit">保存订位意向</button>
      </form>
    </div>
    <div v-else class="reservation-success">
      <div class="success-icon" aria-hidden="true">✓</div>
      <h2 id="reservation-success-title" ref="successHeading" tabindex="-1">这一餐，先记下了</h2>
      <p id="reservation-summary">{{ summary }}</p>
      <p class="dialog-note">{{ saved ? '订位意向已保存在当前浏览器。这是功能演示，尚未产生真实餐厅订单。' : '当前浏览器无法保存信息，请自行记下用餐时间。这是功能演示，尚未产生真实餐厅订单。' }}</p>
      <button class="button button-green" @click="isOpen = false">期待相聚</button>
    </div>
  </BaseDialog>
</template>
