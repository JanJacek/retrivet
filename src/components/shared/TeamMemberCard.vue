<script setup lang="ts">
defineProps<{
  name: string
  role: string
  image: string
}>()
</script>

<template>
  <article class="grid grid-cols-[5rem_1fr] items-center gap-4 rounded-2xl bg-[var(--color-surface)] p-4 shadow-sm">
    <img :src="image" :alt="name" class="h-20 w-20 rounded-2xl object-cover" />
    <div>
      <p class="font-semibold">{{ name }}</p>
      <p class="text-sm text-[var(--color-muted)]">{{ role }}</p>
    </div>
  </article>
</template>
