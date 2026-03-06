<template>
  <section
    id="start"
    ref="heroSection"
    class="grid gap-10 pb-10 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
  >
    <div>
      <p
        class="mb-4 inline-block rounded-full bg-[var(--color-surface-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary-strong)]"
      >
        Sekcja 1 • Opieka całodobowa
      </p>
      <h1 class="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
        Troskliwa opieka weterynaryjna
        <br />
        dla psów i kotów
      </h1>
      <p class="mt-5 max-w-xl text-[var(--color-muted)] leading-relaxed">
        W Retrivet łączymy szybkie decyzje kliniczne z empatycznym podejściem. Diagnoza, leczenie i
        profilaktyka w jednym miejscu.
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a
          :href="calendarLink"
          class="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <i class="mdi mdi-calendar-month text-base leading-none" aria-hidden="true" />
          <span>Zaplanuj wizytę</span></a
        >
      </div>
    </div>

    <div class="relative lg:translate-y-6">
      <img
        ref="heroImage"
        class="h-[26rem] w-full rounded-[2rem] object-cover shadow-xl will-change-transform"
        src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1300&q=80"
        alt="Weterynarz badający psa"
      />
      <div
        ref="heroBadge"
        class="absolute -bottom-5 left-5 w-52 rounded-2xl bg-white/95 p-4 shadow-lg will-change-transform"
      >
        <p class="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Najbliższy wolny termin
        </p>
        <p class="mt-1 text-lg font-semibold">Wtorek, 12:40</p>
        <p class="text-sm text-[var(--color-muted)]">konsultacja internistyczna</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap, initMagicScroll } from '@/lib/magic-scroll'

defineProps<{
  calendarLink: string
}>()

const heroSection = ref<HTMLElement | null>(null)
const heroImage = ref<HTMLElement | null>(null)
const heroBadge = ref<HTMLElement | null>(null)

let ctx: gsap.Context | null = null

onMounted(() => {
  if (!heroSection.value || !heroImage.value || !heroBadge.value) {
    return
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  initMagicScroll()

  ctx = gsap.context(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: heroSection.value,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      .to(heroImage.value, { y: -86, ease: 'none' }, 0)
      .to(heroBadge.value, { y: -46, ease: 'none' }, 0)

    const statsSection = document.getElementById('zaufanie')
    if (statsSection) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: statsSection,
            start: 'top 70%',
            end: 'bottom 25%',
            scrub: true,
          },
        })
        .to(
          heroBadge.value,
          {
            opacity: 0,
            scale: 0.96,
            ease: 'none',
            duration: 0.24,
          },
          0.72,
        )
    }
  }, heroSection)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>
