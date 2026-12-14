<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
</script>

<template>
  <div>
    <navigation />
    <router-view></router-view>
    <ScrollToTop />
  </div>
</template>

<style scoped></style>
