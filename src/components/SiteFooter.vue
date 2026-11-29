<script setup>
const year = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Shanghai', year: 'numeric' }).format(new Date());
</script>

<template>
  <footer class="site-footer">
    <a class="footer-brand" href="#home">山野 <span>SANYE</span></a>
    <p>四季有味，相聚有时。</p>
    <span>© {{ year }} 山野时令餐厅 · 概念展示</span>
    <a href="https://unsplash.com" target="_blank" rel="noreferrer">摄影来自 Unsplash</a>
  </footer>
</template>
