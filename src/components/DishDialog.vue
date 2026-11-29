<script setup>
import BaseDialog from './BaseDialog.vue';
import { categoryNames } from '../data/menu.js';

defineProps({ dish: { type: Object, default: null } });
defineEmits(['reserve']);
const isOpen = defineModel({ type: Boolean, default: false });
</script>

<template>
  <BaseDialog id="dish-dialog" v-model="isOpen" class="dish-dialog" label-id="dish-dialog-title" close-label="关闭菜品详情">
    <template v-if="dish">
      <img :src="`/assets/${dish.image}.jpg`" :alt="dish.name">
      <div class="dish-dialog-copy">
        <p class="section-kicker">{{ categoryNames[dish.category] }}</p>
        <div class="dish-dialog-heading"><h2 id="dish-dialog-title">{{ dish.name }}</h2><span>¥{{ dish.price }}</span></div>
        <p>{{ dish.detail }}</p>
        <p class="allergen-note">过敏原提示：{{ dish.allergens }}</p>
        <button class="button button-green" @click="$emit('reserve')">喜欢这道，预订席位</button>
      </div>
    </template>
  </BaseDialog>
</template>
