<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const emit = defineEmits(['reserve']);
const mobileOpen = ref(false);
const activeSection = ref('home');
const links = [
  { id: 'home', label: '首页' },
  { id: 'menu', label: '时令菜单' },
  { id: 'story', label: '关于山野' },
  { id: 'visit', label: '来店坐坐' },
];
let observer;
let mediaQuery;

function closeMobileNav() { mobileOpen.value = false; }
function onEscape(event) { if (event.key === 'Escape') closeMobileNav(); }
function onResize(event) { if (event.matches) closeMobileNav(); }
function reserve() { closeMobileNav(); emit('reserve'); }

onMounted(() => {
  document.addEventListener('keydown', onEscape);
  mediaQuery = window.matchMedia('(min-width: 761px)');
  mediaQuery.addEventListener('change', onResize);
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) activeSection.value = entry.target.id;
    }
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  links.forEach(link => {
    const section = document.getElementById(link.id);
    if (section) observer.observe(section);
  });
});

// 组件卸载时释放事件与观察器，避免热更新重复绑定。
onUnmounted(() => {
  document.removeEventListener('keydown', onEscape);
  mediaQuery?.removeEventListener('change', onResize);
  observer?.disconnect();
});
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#home" aria-label="山野餐厅首页">
      <svg class="brand-mark" viewBox="0 0 52 48" fill="none" aria-hidden="true"><path d="M5 36 19 10l9 17 7-11 12 20H5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" /><path d="m13 36 7-13 7 13m1-9 5 9M5 42h42" stroke="currentColor" stroke-width="1.6" /></svg>
      <span class="brand-name">山野<span>SANYE</span></span>
      <span class="brand-descriptor">时令餐厅</span>
    </a>
    <nav class="desktop-nav" aria-label="主导航">
      <a v-for="link in links" :key="link.id" :href="`#${link.id}`" :class="{ active: activeSection === link.id }" :aria-current="activeSection === link.id ? 'location' : undefined">{{ link.label }}</a>
    </nav>
    <div class="header-actions">
      <button class="button button-green small" @click="reserve"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="15" rx="2" /><path d="M8 3v6m8-6v6M4 12h16" /></svg>预订席位</button>
      <button class="mobile-toggle icon-button" :aria-label="mobileOpen ? '收起导航' : '展开导航'" :aria-expanded="mobileOpen" aria-controls="mobile-nav" @click="mobileOpen = !mobileOpen"><span></span><span></span></button>
    </div>
    <nav id="mobile-nav" class="mobile-nav" aria-label="手机导航" :hidden="!mobileOpen">
      <a v-for="link in links" :key="link.id" :href="`#${link.id}`" @click="closeMobileNav">{{ link.label }}</a>
    </nav>
  </header>
</template>
