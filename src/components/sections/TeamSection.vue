<template>
  <section id="zespol" class="pt-0 pb-14">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 6 • Zespół
    </p>
    <h2 class="mt-2 font-serif text-4xl">Poznaj zespół Retrivet</h2>
    <p class="mt-4 max-w-3xl text-[var(--color-muted)]">
      Wybierz specjalizację. Pokazujemy maksymalnie 7 lekarzy.
    </p>

    <div class="mt-7 flex flex-wrap gap-2">
      <button
        v-for="specialty in specialties"
        :key="specialty"
        type="button"
        class="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition"
        :class="
          selectedSpecialty === specialty
            ? 'bg-[var(--color-primary)] text-white'
            : 'bg-[var(--color-surface-soft)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
        "
        @click="selectSpecialty(specialty)"
      >
        {{ specialty }}
      </button>
    </div>

    <div class="avatar-cloud mt-8">
      <figure
        v-for="person in visibleTeam"
        :key="person.name"
        class="avatar-item"
      >
        <img :src="person.image" :alt="person.name" class="avatar-image" />
        <figcaption class="avatar-name">{{ displayName(person.name) }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  team: Array<{
    name: string
    role: string
    image: string
    motto?: string
  }>
}>()

const selectedSpecialty = ref('')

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

  return [...collected]
})

const filteredTeam = computed(() =>
  props.team.filter((person) =>
    person.role
      .split(',')
      .map((item) => item.trim())
      .includes(selectedSpecialty.value),
  ),
)

const visibleTeam = computed(() => filteredTeam.value.slice(0, 7))

function selectSpecialty(specialty: string) {
  selectedSpecialty.value = specialty
}

function displayName(name: string) {
  return name.replace('lek. wet. ', '').trim()
}

watch(
  specialties,
  (list) => {
    if (!list.length) {
      selectedSpecialty.value = ''
      return
    }

    if (!list.includes(selectedSpecialty.value)) {
      selectedSpecialty.value = list[0] ?? ''
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.avatar-cloud {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.avatar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-image {
  height: 5.3rem;
  width: 5.3rem;
  border-radius: 9999px;
  border: 3px solid color-mix(in srgb, white 75%, var(--color-line) 25%);
  object-fit: cover;
  transition: transform 220ms ease, box-shadow 220ms ease, filter 220ms ease;
}

.avatar-image:hover {
  transform: translateY(-3px) scale(1.04);
  box-shadow: 0 10px 22px rgba(15, 118, 110, 0.22);
  filter: saturate(1.08);
}

.avatar-name {
  margin-top: 0.45rem;
  text-align: center;
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--color-ink);
}

@media (min-width: 768px) {
  .avatar-cloud {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .avatar-cloud {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .avatar-image {
    height: 4.4rem;
    width: 4.4rem;
  }
}
</style>
