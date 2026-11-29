<script setup>
defineEmits(['reserve']);
</script>

<template>
<section class="hero" id="home" aria-labelledby="hero-title">
      <img class="hero-image" src="/assets/restaurant.jpg" alt="暖色灯光下，绿植、木桌与舒适座椅构成的餐厅空间" fetchpriority="high" width="2200" height="1467">
      <div class="hero-shade"></div>
      <div class="hero-content"><p class="hero-intro"><span></span>应季而食，自在相聚</p><h1 id="hero-title">好好吃饭，<br>好聚好散。</h1><p class="hero-description">把四季的鲜，做成餐桌上的暖。<br>在山野，为一顿饭，留一点时间。</p><div class="hero-buttons"><a class="button button-white" href="#menu">发现时令风味</a><button class="button button-outline" @click="$emit('reserve')">预订一席好时光</button></div></div>
      <div class="hero-caption"><span class="caption-line"></span><span>一餐一味，皆是生活</span><span class="hero-caption-en">A little closer to nature.</span></div>
      <a class="hero-scroll" href="#season" aria-label="了解山野的时令风味"><span>往下，慢慢看</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></a>
    </section>
<section class="season-strip" id="season" aria-label="山野的餐桌理念">
      <div class="season-note"><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M11 29c-7-16 8-21 20-20 0 12-4 27-20 20Zm0 0L26 14M18 22v-7m0 7h7"/></svg><span>顺着时节，尝一口新鲜</span></div>
      <div class="season-values"><span>当季鲜食</span><i></i><span>用心手作</span><i></i><span>自在餐桌</span></div>
    </section>
</template>

