<template>
  <section id="zaufanie" class="grid gap-4 py-10 sm:grid-cols-3">
    <StatCard
      v-for="stat in stats"
      :key="stat.title"
      :title="stat.title"
      :value="stat.value"
      :caption="stat.caption"
      :tone="stat.tone"
    />
  </section>
</template>

<script setup lang="ts">
import StatCard from '@/components/shared/StatCard.vue'

defineProps<{
  stats: Array<{
    title: string
    value: string
    caption: string
    tone?: 'default' | 'soft' | 'primary'
  }>
}>()
</script>
