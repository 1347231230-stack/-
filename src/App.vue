<script setup>
import { nextTick, ref } from 'vue';
import SiteHeader from './components/SiteHeader.vue';
import HeroSection from './components/HeroSection.vue';
import MenuSection from './components/MenuSection.vue';
import StorySection from './components/StorySection.vue';
import VisitSection from './components/VisitSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import DishDialog from './components/DishDialog.vue';
import ReservationDialog from './components/ReservationDialog.vue';

const reservationOpen = ref(false);
const dishOpen = ref(false);
const selectedDish = ref(null);

function openDish(dish) {
  selectedDish.value = dish;
  dishOpen.value = true;
}

async function reserveFromDish() {
  dishOpen.value = false;
  await nextTick();
  reservationOpen.value = true;
}
</script>

<template>
  <a class="skip-link" href="#main">跳转至主要内容</a>
  <SiteHeader @reserve="reservationOpen = true" />
  <main id="main">
    <HeroSection @reserve="reservationOpen = true" />
    <MenuSection @select="openDish" />
    <StorySection />
    <VisitSection @reserve="reservationOpen = true" />
  </main>
  <SiteFooter />
  <DishDialog v-model="dishOpen" :dish="selectedDish" @reserve="reserveFromDish" />
  <ReservationDialog v-model="reservationOpen" />
</template>
