<template>
  <section id="klinika" ref="clinicSection" class="py-10">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 5 • Nasza klinika
    </p>
    <h2 class="mt-2 font-serif text-3xl">Miejsce, które tworzymy razem z opiekunami zwierząt</h2>
    <div class="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div class="space-y-4">
        <div
          v-for="(value, index) in values"
          :key="value.title"
          :style="{ transitionDelay: getCardDelay(index) }"
          :class="
            visibleCards[index]
              ? 'translate-y-0 opacity-100'
              : 'translate-y-14 opacity-0'
          "
          class="transform-gpu transition duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <ValueCard :title="value.title" :text="value.text" :tone="value.tone" />
        </div>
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
import { onMounted, onUnmounted, ref } from 'vue'
import ValueCard from '@/components/shared/ValueCard.vue'

const props = defineProps<{
  values: Array<{
    title: string
    text: string
    tone?: 'default' | 'soft'
  }>
}>()

const clinicSection = ref<HTMLElement | null>(null)
const visibleCards = ref<boolean[]>([])
let rafId = 0
let prefersReducedMotion = false

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function getCardDelay(index: number) {
  const revealDelay = index * 180
  const hideDelay = (props.values.length - 1 - index) * 180
  return `${visibleCards.value[index] ? revealDelay : hideDelay}ms`
}

function updateVisibilityByScroll() {
  if (!clinicSection.value || prefersReducedMotion) {
    return
  }

  const rect = clinicSection.value.getBoundingClientRect()
  const start = window.innerHeight * 0.82
  const end = -rect.height * 0.2
  const progress = clamp((start - rect.top) / (start - end), 0, 1)
  const visibleCount = Math.floor(progress * (props.values.length + 0.35))

  visibleCards.value = props.values.map((_, index) => index < visibleCount)
}

function onScroll() {
  if (rafId) {
    return
  }

  rafId = window.requestAnimationFrame(() => {
    updateVisibilityByScroll()
    rafId = 0
  })
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    visibleCards.value = props.values.map(() => true)
    return
  }

  visibleCards.value = props.values.map(() => false)
  updateVisibilityByScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId) {
    window.cancelAnimationFrame(rafId)
  }
})
</script>
