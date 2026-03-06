<template>
  <section id="pacjenci" ref="patientsSection" class="py-14">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 6A • Nasi pacjenci
    </p>
    <h2 class="mt-2 font-serif text-4xl leading-tight">Historie naszych pacjentów w kadrach</h2>
    <p class="mt-4 max-w-3xl text-[var(--color-muted)]">
      Każde zdjęcie to mała opowieść o powrocie do zdrowia.
    </p>

    <div
      ref="experiencePanel"
      class="mt-8 overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-br from-[#fff7e7] via-[#f4f0ff] to-[#eaf8ff] p-5 shadow-[0_20px_42px_rgba(23,44,70,0.15)] sm:p-7"
    >
      <div ref="galleryViewport" class="relative overflow-hidden">
        <div ref="galleryTrack" class="flex gap-4 will-change-transform">
          <figure
            v-for="photo in photos"
            :key="photo.name"
            class="gallery-card relative overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-md"
          >
            <img
              class="h-[324px] w-full object-cover sm:h-[356px]"
              :src="photo.src"
              :alt="photo.alt"
            />
            <figcaption
              class="absolute bottom-3 left-3 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
            >
              {{ photo.name }} • {{ photo.species }}
            </figcaption>
          </figure>
        </div>
      </div>

      <div class="mt-6 flex justify-center">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
        >
          <i class="mdi mdi-image-multiple text-base leading-none" aria-hidden="true" />
          <span>Zobacz całą galerię</span>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap, initMagicScroll } from '@/lib/magic-scroll'

const photos = [
  {
    name: 'Luna',
    species: 'Kotka',
    alt: 'Kotka Luna na kocu',
    src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Borys',
    species: 'Pies',
    alt: 'Pies Borys po spacerze',
    src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Mela',
    species: 'Kotka',
    alt: 'Szara kotka na podłodze',
    src: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Tofik',
    species: 'Królik',
    alt: 'Królik na miękkim tle',
    src: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Riko',
    species: 'Pies',
    alt: 'Pies patrzący w obiektyw',
    src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Figa',
    species: 'Świnka morska',
    alt: 'Świnka morska na rękach',
    src: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Nori',
    species: 'Kotka',
    alt: 'Kotka w świetle dziennym',
    src: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Maks',
    species: 'Pies',
    alt: 'Pies na trawie',
    src: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1400&q=80',
  },
] as const

const patientsSection = ref<HTMLElement | null>(null)
const experiencePanel = ref<HTMLElement | null>(null)
const galleryViewport = ref<HTMLElement | null>(null)
const galleryTrack = ref<HTMLElement | null>(null)

let ctx: gsap.Context | null = null

onMounted(() => {
  if (
    !patientsSection.value ||
    !experiencePanel.value ||
    !galleryViewport.value ||
    !galleryTrack.value
  ) {
    return
  }
  const panel = experiencePanel.value
  const viewport = galleryViewport.value
  const track = galleryTrack.value

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  initMagicScroll()

  ctx = gsap.context(() => {
    const getMaxShift = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
    const getScrollDistance = () => Math.max(900, getMaxShift() * 1.4)

    gsap.set(track, { x: 0 })

    gsap.to(track, {
      x: () => -getMaxShift(),
      ease: 'none',
      scrollTrigger: {
        trigger: panel,
        start: 'top 85%',
        end: () => `+=${getScrollDistance()}`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    })
  }, patientsSection)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<style scoped>
.gallery-card {
  flex: 0 0 calc((100% - 1rem) / 2);
}

@media (max-width: 640px) {
  .gallery-card {
    flex-basis: calc((100% - 0.75rem) / 2);
  }
}
</style>
