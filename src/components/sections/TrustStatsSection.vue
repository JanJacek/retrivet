<template>
  <section ref="statsSection" id="zaufanie" class="grid gap-4 py-10 sm:grid-cols-3">
    <div
      v-for="(stat, index) in stats"
      :key="stat.title"
      :style="cardStyles[index]"
      class="will-change-[opacity,transform]"
    >
      <StatCard :title="stat.title" :value="stat.value" :caption="stat.caption" :tone="stat.tone" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import StatCard from '@/components/shared/StatCard.vue'

const props = defineProps<{
  stats: Array<{
    title: string
    value: string
    caption: string
    tone?: 'default' | 'soft' | 'primary'
  }>
}>()

const statsSection = ref<HTMLElement | null>(null)
const cardStyles = ref<Array<Record<string, string>>>([])

let rafId = 0
let prefersReducedMotion = false

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function setDefaultStyles() {
  cardStyles.value = props.stats.map(() => ({
    opacity: '1',
    transform: 'translate3d(0, 0, 0) scale(1)',
  }))
}

function updateCardStyles() {
  if (!statsSection.value || prefersReducedMotion) {
    return
  }

  const rect = statsSection.value.getBoundingClientRect()
  const rawProgress = (window.innerHeight * 0.7 - rect.top) / (rect.height + window.innerHeight * 0.2)
  const progress = clamp(rawProgress, 0, 1)

  cardStyles.value = props.stats.map((_, index) => {
    const start = 0.24 + index * 0.16
    const end = start + 0.24
    const phase = clamp((progress - start) / (end - start), 0, 1)

    return {
      opacity: `${1 - phase}`,
      transform: `translate3d(0, ${-phase * 26}px, 0) scale(${1 - phase * 0.04})`,
    }
  })
}

function onScroll() {
  if (rafId) {
    return
  }

  rafId = window.requestAnimationFrame(() => {
    updateCardStyles()
    rafId = 0
  })
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setDefaultStyles()
  updateCardStyles()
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
