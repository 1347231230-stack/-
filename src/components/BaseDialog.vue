<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

defineProps({ labelId: { type: String, required: true }, closeLabel: { type: String, required: true } });
const isOpen = defineModel({ type: Boolean, default: false });
const dialog = ref(null);

function syncScrollLock() {
  document.body.classList.toggle('modal-open', Boolean(document.querySelector('dialog[open]')));
}

// 对话框开关由 Vue 状态驱动，保留浏览器原生的焦点约束。
watch(isOpen, async open => {
  await nextTick();
  if (!dialog.value || open !== isOpen.value) return;
  if (open && !dialog.value.open) dialog.value.showModal();
  if (!open && dialog.value.open) dialog.value.close();
  syncScrollLock();
}, { immediate: true, flush: 'post' });

function onClose() {
  isOpen.value = false;
  syncScrollLock();
}

function onBackdropClick(event) {
  if (event.target !== dialog.value) return;
  const bounds = dialog.value.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) isOpen.value = false;
}

onBeforeUnmount(() => {
  dialog.value?.close();
  syncScrollLock();
});
</script>

<template>
  <dialog ref="dialog" :aria-labelledby="labelId" @close="onClose" @cancel.prevent="isOpen = false" @click="onBackdropClick">
    <button class="dialog-close icon-button" :aria-label="closeLabel" @click="isOpen = false">×</button>
    <slot />
  </dialog>
</template>
