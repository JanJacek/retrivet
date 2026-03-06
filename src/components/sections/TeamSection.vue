<template>
  <section id="zespol" class="grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
    <div>
      <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
        Sekcja 6 • Zespół
      </p>
      <h2 class="mt-2 font-serif text-3xl">Lekarze, którym możesz zaufać</h2>
      <p class="mt-4 max-w-xl text-[var(--color-muted)]">
        Pracujemy w małym, stałym składzie. Dzięki temu znamy historię pacjentów i skracamy czas
        diagnozy.
      </p>
    </div>
    <div class="space-y-4">
      <TeamMemberCard
        v-for="person in team"
        :key="person.name"
        :name="person.name"
        :role="person.role"
        :image="person.image"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import TeamMemberCard from '@/components/shared/TeamMemberCard.vue'

defineProps<{
  team: Array<{
    name: string
    role: string
    image: string
  }>
}>()
</script>
