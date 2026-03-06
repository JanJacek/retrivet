<template>
  <section id="uslugi" class="grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
    <div class="lg:order-2">
      <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
        Sekcja 3 • Usługi
      </p>
      <h2 class="mt-2 font-serif text-3xl sm:text-4xl">Kompleksowe leczenie w jednej przychodni</h2>
      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="category in serviceCategories"
          :key="category"
          type="button"
          class="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition"
          :class="
            selectedCategory === category
              ? 'bg-[var(--color-primary)] text-white'
              : 'bg-[var(--color-surface)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
          "
          @click="selectCategory(category)"
        >
          {{ category }}
        </button>
      </div>
      <div class="min-h-[26rem]">
        <ul class="mt-4 grid gap-3 sm:grid-cols-2">
          <ServiceCard
            v-for="item in visibleServices"
            :key="item.name"
            :name="item.name"
            :category="item.category"
          />
        </ul>
        <p v-if="filteredServices.length === 0" class="mt-4 text-sm text-[var(--color-muted)]">
          Brak usług dla podanych kryteriów.
        </p>
        <div class="mt-5 flex flex-wrap gap-3">
          <button
            v-if="hasMoreServices"
            type="button"
            class="rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            @click="showMoreServices"
          >
            Pokaż więcej usług
          </button>
          <button
            v-if="canCollapseServices"
            type="button"
            class="rounded-full bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:opacity-90"
            @click="collapseServices"
          >
            Zwiń listę
          </button>
        </div>
      </div>
    </div>
    <div class="lg:order-1 lg:sticky lg:top-6 lg:self-start">
      <img
        class="h-[22rem] w-full rounded-[2rem] object-cover lg:h-[34rem]"
        src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1200&q=80"
        alt="Pies podczas badania w gabinecie"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import ServiceCard from '@/components/shared/ServiceCard.vue'

const props = defineProps<{
  services: Array<{
    name: string
    category: string
  }>
}>()

const collapsedServicesCount = 12
const expandedServicesCount = Number.MAX_SAFE_INTEGER
const selectedCategory = ref('Wszystkie')
const visibleServicesCount = ref(collapsedServicesCount)

const serviceCategories = computed(() => [
  'Wszystkie',
  ...new Set(props.services.map((service) => service.category)),
])

const filteredServices = computed(() => {
  return props.services.filter((service) => {
    const categoryMatch =
      selectedCategory.value === 'Wszystkie' || service.category === selectedCategory.value
    return categoryMatch
  })
})

const visibleServices = computed(() =>
  filteredServices.value.slice(0, visibleServicesCount.value),
)
const hasMoreServices = computed(
  () =>
    filteredServices.value.length > collapsedServicesCount &&
    visibleServicesCount.value === collapsedServicesCount,
)
const canCollapseServices = computed(
  () =>
    filteredServices.value.length > collapsedServicesCount &&
    visibleServicesCount.value > collapsedServicesCount,
)

function selectCategory(category: string) {
  selectedCategory.value = category
  visibleServicesCount.value = collapsedServicesCount
}

function showMoreServices() {
  visibleServicesCount.value = expandedServicesCount
}

function collapseServices() {
  visibleServicesCount.value = collapsedServicesCount
}
</script>
