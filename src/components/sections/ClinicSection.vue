<template>
  <section id="klinika" class="py-10">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 5 • Nasza klinika
    </p>
    <h2 class="mt-2 font-serif text-3xl">Miejsce, które tworzymy razem z opiekunami zwierząt</h2>
    <div class="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div class="space-y-4">
        <ValueCard
          v-for="value in values"
          :key="value.title"
          :title="value.title"
          :text="value.text"
          :tone="value.tone"
        />
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <img
          class="h-56 w-full rounded-3xl object-cover sm:h-64 lg:h-72"
          src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80"
          alt="Recepcja kliniki weterynaryjnej"
        />
        <img
          class="h-56 w-full rounded-3xl object-cover sm:h-64 lg:ml-8 lg:h-80"
          src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1400&q=80"
          alt="Kot podczas badania kontrolnego"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ValueCard from '@/components/shared/ValueCard.vue'

defineProps<{
  values: Array<{
    title: string
    text: string
    tone?: 'default' | 'soft'
  }>
}>()
</script>
