<script setup lang="ts">
import { RouterView } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import ScrollToTop from '@/components/ScrollToTop.vue'
import FloatingThemeToggle from '@/components/FloatingThemeToggle.vue'
</script>

<template>
  <div>
    <navigation />
    <router-view></router-view>
    <FloatingThemeToggle />
    <ScrollToTop />
  </div>
</template>

<style scoped></style>
