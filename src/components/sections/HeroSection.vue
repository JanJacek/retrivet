<template>
  <section
    id="start"
    ref="heroSection"
    class="grid gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
  >
    <div :style="textStyle" class="will-change-transform">
      <p
        class="mb-4 inline-block rounded-full bg-[var(--color-surface-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary-strong)]"
      >
        Sekcja 1 • Opieka całodobowa
      </p>
      <h1 class="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
        Troskliwa opieka weterynaryjna dla psów i kotów
      </h1>
      <p class="mt-5 max-w-xl text-[var(--color-muted)]">
        W Retrivet łączymy szybkie decyzje kliniczne z empatycznym podejściem. Diagnoza,
        leczenie i profilaktyka w jednym miejscu.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a
          :href="calendarLink"
          class="rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >Zaplanuj wizytę</a
        >
        <a
          href="tel:+48123456789"
          class="rounded-full bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-sm transition hover:-translate-y-0.5"
          >Zadzwoń do recepcji</a
        >
      </div>
    </div>

    <div class="relative lg:translate-y-6">
      <img
        class="h-[26rem] w-full rounded-[2rem] object-cover shadow-xl"
        src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1300&q=80"
        alt="Weterynarz badający psa"
      />
      <div class="absolute -bottom-5 left-5 w-52 rounded-2xl bg-white/95 p-4 shadow-lg">
        <p class="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Najbliższy wolny termin</p>
        <p class="mt-1 text-lg font-semibold">Wtorek, 12:40</p>
        <p class="text-sm text-[var(--color-muted)]">konsultacja internistyczna</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

defineProps<{
  calendarLink: string
}>()

const heroSection = ref<HTMLElement | null>(null)
const textStyle = ref<Record<string, string>>({ transform: 'translate3d(0, 0px, 0)' })

let rafId = 0
let prefersReducedMotion = false
let initialTop = 0

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function updateParallax() {
  if (!heroSection.value || prefersReducedMotion) {
    return
  }

  const rect = heroSection.value.getBoundingClientRect()
  const scrolledDistance = initialTop - rect.top
  const rawProgress = scrolledDistance / (rect.height * 0.75)
  const progress = clamp(rawProgress, 0, 1)

  textStyle.value = {
    transform: `translate3d(0, ${-progress * 120}px, 0)`,
    opacity: `${1 - progress * 0.12}`,
  }
}

function onScroll() {
  if (rafId) {
    return
  }

  rafId = window.requestAnimationFrame(() => {
    updateParallax()
    rafId = 0
  })
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  initialTop = heroSection.value?.getBoundingClientRect().top ?? 0
  updateParallax()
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
