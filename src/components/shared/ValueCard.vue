<template>
  <article :class="['rounded-3xl p-6', tone === 'soft' ? 'bg-[var(--color-surface-soft)]' : 'bg-[var(--color-surface)] shadow-sm']">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      {{ title }}
    </p>
    <p class="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
      {{ text }}
    </p>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  text: string
  tone?: 'default' | 'soft'
}>()
</script>
