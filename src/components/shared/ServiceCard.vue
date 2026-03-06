<script setup lang="ts">
defineProps<{
  name: string
  category: string
}>()
</script>

<template>
  <li class="rounded-2xl bg-[var(--color-surface)] p-4 shadow-sm">
    <p class="font-semibold">{{ name }}</p>
    <p class="mt-1 text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
      {{ category }}
    </p>
  </li>
</template>
