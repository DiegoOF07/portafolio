<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { useLocale, homeRoute } from '@/i18n'

const { locale, m } = useLocale()
</script>

<template>
  <section class="not-found">
    <p class="code">404</p>
    <h1>{{ m.notFound.title }}</h1>
    <RouterLink :to="homeRoute(locale)" class="back"><ArrowLeft :size="18" aria-hidden="true" /> {{ m.notFound.back }}</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  max-width: 900px;
  margin: 0 auto;
  padding: 6rem 2rem;
}

.code {
  margin: 0;
  color: var(--act);
  font-family: var(--font-hud);
  font-size: 4rem;
  line-height: 1;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ink);
  font-weight: 600;
}

.back:hover {
  color: var(--act);
}
</style>
