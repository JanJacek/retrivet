<template>
  <section id="zespol" class="grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr]">
    <div>
      <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
        Sekcja 6 • Zespół
      </p>
      <h2 class="mt-2 font-serif text-3xl">Lekarze, którym możesz zaufać</h2>
      <p class="mt-4 max-w-xl text-[var(--color-muted)]">
        Pracujemy w małym, stałym składzie. Dzięki temu znamy historię pacjentów i skracamy czas
        diagnozy.
      </p>

      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="specialty in specialties"
          :key="specialty"
          type="button"
          class="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition"
          :class="
            selectedSpecialty === specialty
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
          "
          @click="selectSpecialty(specialty)"
        >
          {{ specialty }}
        </button>
      </div>
    </div>

    <div>
      <div
        class="h-[28rem] overflow-y-auto rounded-3xl bg-[var(--color-surface-soft)]/70 p-4 sm:p-5"
      >
        <div class="grid gap-4 grid-cols-1">
          <TeamMemberCard
            v-for="person in visibleTeam"
            :key="person.name"
            :name="person.name"
            :role="person.role"
            :image="person.image"
          />
        </div>

        <p v-if="filteredTeam.length === 0" class="mt-2 text-sm text-[var(--color-muted)]">
          Brak lekarzy dla podanych kryteriów.
        </p>
      </div>

      <div class="mt-4 flex flex-wrap gap-3">
        <button
          v-if="hasMoreTeam"
          type="button"
          class="rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          @click="showMoreTeam"
        >
          Pokaż więcej lekarzy
        </button>
        <button
          v-if="canCollapseTeam"
          type="button"
          class="rounded-full bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:opacity-90"
          @click="collapseTeam"
        >
          Zwiń listę
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import TeamMemberCard from '@/components/shared/TeamMemberCard.vue'

const props = defineProps<{
  team: Array<{
    name: string
    role: string
    image: string
  }>
}>()

const selectedSpecialty = ref('Wszyscy')
const visibleTeamCount = ref(Number.MAX_SAFE_INTEGER)

function getTeamPerPage() {
  return selectedSpecialty.value === 'Wszyscy' ? Number.MAX_SAFE_INTEGER : 4
}

const specialties = computed(() => {
  const collected = new Set<string>()
  for (const person of props.team) {
    for (const rawRole of person.role.split(',')) {
      const role = rawRole.trim()
      if (role) {
        collected.add(role)
      }
    }
  }

  return ['Wszyscy', ...collected]
})

const filteredTeam = computed(() => {
  return props.team.filter((person) => {
    const matchesSpecialty =
      selectedSpecialty.value === 'Wszyscy' ||
      person.role
        .split(',')
        .map((item) => item.trim())
        .includes(selectedSpecialty.value)

    return matchesSpecialty
  })
})

const visibleTeam = computed(() => filteredTeam.value.slice(0, visibleTeamCount.value))
const hasMoreTeam = computed(() => visibleTeam.value.length < filteredTeam.value.length)
const canCollapseTeam = computed(
  () => filteredTeam.value.length > getTeamPerPage() && visibleTeamCount.value > getTeamPerPage(),
)

function selectSpecialty(specialty: string) {
  selectedSpecialty.value = specialty
  visibleTeamCount.value = getTeamPerPage()
}

function showMoreTeam() {
  visibleTeamCount.value += getTeamPerPage()
}

function collapseTeam() {
  visibleTeamCount.value = getTeamPerPage()
}
</script>
