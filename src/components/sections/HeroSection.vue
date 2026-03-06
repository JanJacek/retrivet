<template>
  <section id="start" class="grid gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
    <div>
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
        :style="imageStyle"
        class="h-[26rem] w-full rounded-[2rem] object-cover shadow-xl"
        src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1300&q=80"
        alt="Weterynarz badający psa"
      />
      <div
        :style="badgeStyle"
        class="absolute -bottom-5 left-5 w-52 rounded-2xl bg-white/95 p-4 shadow-lg"
      >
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

const imageStyle = ref<Record<string, string>>({
  transform: 'translate3d(0, 0px, 0)',
  willChange: 'transform',
})
const badgeStyle = ref<Record<string, string>>({
  transform: 'translate3d(0, 0px, 0)',
  willChange: 'transform',
})

let rafId = 0
let prefersReducedMotion = false

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function updateHeroMotion() {
  if (prefersReducedMotion) {
    return
  }

  const start = 260
  const end = 980
  const progress = clamp((window.scrollY - start) / (end - start), 0, 1)

  imageStyle.value = {
    transform: `translate3d(0, ${-progress * 34}px, 0)`,
    willChange: 'transform',
  }
  badgeStyle.value = {
    transform: `translate3d(0, ${-progress * 78}px, 0)`,
    willChange: 'transform',
  }
}

function onScroll() {
  if (rafId) {
    return
  }

  rafId = window.requestAnimationFrame(() => {
    updateHeroMotion()
    rafId = 0
  })
}

onMounted(() => {
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  updateHeroMotion()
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
