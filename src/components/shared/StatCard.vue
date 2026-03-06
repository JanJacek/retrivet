<template>
  <article
    :class="[
      'rounded-3xl p-6',
      tone === 'primary'
        ? 'bg-[var(--color-primary)] text-white'
        : tone === 'soft'
          ? 'bg-[var(--color-surface-soft)]'
          : 'bg-[var(--color-surface)] shadow-sm',
    ]"
  >
    <p
      :class="[
        'text-sm font-semibold uppercase tracking-[0.12em]',
        tone === 'primary' ? 'text-white/80' : 'text-[var(--color-muted)]',
      ]"
    >
      {{ title }}
    </p>
    <p class="mt-2 text-3xl font-semibold">{{ value }}</p>
    <p :class="['mt-2 text-sm', tone === 'primary' ? 'text-white/80' : 'text-[var(--color-muted)]']">
      {{ caption }}
    </p>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  value: string
  caption: string
  tone?: 'default' | 'soft' | 'primary'
}>()
</script>
