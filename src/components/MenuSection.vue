<script setup>
import { computed, ref } from 'vue';
import { categories, dishes } from '../data/menu.js';

defineEmits(['select']);
const activeCategory = ref('signature');
const tabButtons = ref([]);
const visibleDishes = computed(() => activeCategory.value === 'signature'
  ? dishes.slice(0, 3)
  : dishes.filter(dish => dish.category === activeCategory.value));

function navigateTabs(event, index) {
  let next;
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % categories.length; break;
    case 'ArrowLeft': next = (index - 1 + categories.length) % categories.length; break;
    case 'Home': next = 0; break;
    case 'End': next = categories.length - 1; break;
    default: return;
  }
  event.preventDefault();
  activeCategory.value = categories[next].id;
  tabButtons.value[next].focus();
}
</script>

<template>
  <section id="menu" class="menu-section section-wrap" aria-labelledby="menu-title">
    <div class="section-heading">
      <div><p class="section-kicker">从食材出发，把风味留下</p><h2 id="menu-title">这一餐，吃点喜欢的</h2></div>
      <p class="heading-note">应季的食材，恰好的火候。<br>总有一道，让你惦记下一次。</p>
    </div>
    <div class="menu-toolbar">
      <div class="menu-tabs" role="tablist" aria-label="菜单分类">
        <button v-for="(category, index) in categories" :id="`tab-${category.id}`" :key="category.id" ref="tabButtons" role="tab" :aria-selected="activeCategory === category.id" aria-controls="menu-grid" :tabindex="activeCategory === category.id ? 0 : -1" @click="activeCategory = category.id" @keydown="navigateTabs($event, index)">{{ category.label }}</button>
      </div>
      <span class="menu-tip">好食材，不负好时节</span>
    </div>
    <div id="menu-grid" class="menu-grid" role="tabpanel" :aria-labelledby="`tab-${activeCategory}`" tabindex="0">
      <button v-for="dish in visibleDishes" :key="dish.id" class="dish-card" :aria-label="`查看${dish.name}详情，${dish.price}元`" @click="$emit('select', dish)">
        <div class="dish-photo-wrap"><img :src="`/assets/${dish.image}.jpg`" :alt="dish.name" width="1000" height="667" loading="lazy"><span class="dish-tag">{{ dish.tag }}</span></div>
        <div class="dish-info">
          <div class="dish-heading"><h3>{{ dish.name }}</h3><span class="dish-price"><small>¥</small>{{ dish.price }}</span></div>
          <p>{{ dish.description }}</p>
          <div class="dish-meta"><span>{{ dish.meta }}</span><span class="dish-detail-hint">看看这道菜</span></div>
        </div>
      </button>
    </div>
    <p class="menu-footnote">菜品与价格为展示内容，实际供应以餐厅当日菜单为准。</p>
  </section>
</template>
