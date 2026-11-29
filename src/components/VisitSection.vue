<script setup>
defineEmits(['reserve']);
</script>

<template>
<section class="visit-section" id="visit" aria-labelledby="visit-title"><div class="visit-inner section-wrap"><div class="visit-title"><span class="visit-sprig" aria-hidden="true">✳</span><p>留一席，给想见的人</p><h2 id="visit-title">下一顿，<br>在山野见。</h2><button class="button button-white" @click="$emit('reserve')">预订席位</button></div><div class="visit-details"><div><h3>营业时间</h3><p>周一至周日</p><p>午餐 11:30 — 14:30<br>晚餐 17:30 — 21:30</p></div><div><h3>找到我们</h3><p>杭州 · 西湖区</p><p>山野路 18 号，庭院一层</p><span class="demo-location">示例门店地址 · 品牌展示</span></div><div class="visit-bottom"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7c0 5 7 11 7 11s7-6 7-11a7 7 0 0 0-7-7Z"/><circle cx="12" cy="10" r="2.5"/></svg><p>带着好胃口来，剩下的交给我们。</p></div></div></div></section>
</template>
