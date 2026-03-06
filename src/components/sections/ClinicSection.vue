<template>
  <section id="klinika" class="py-14">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 5 • Nasza klinika
    </p>
    <h2 class="mt-2 font-serif text-3xl">Miejsce, które tworzymy razem z opiekunami zwierząt</h2>

    <div class="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div class="relative lg:pr-8">
        <div class="absolute left-4 top-1 h-[calc(100%-1.5rem)] w-px bg-[var(--color-border)]" />

        <article
          v-for="(value, index) in values"
          :key="value.title"
          class="relative mb-8 pl-12 last:mb-0"
        >
          <div
            class="absolute left-0 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-[var(--color-surface-soft)] text-xs font-bold text-[var(--color-primary-strong)]"
          >
            {{ index + 1 }}
          </div>
          <h3 class="text-lg font-semibold text-[var(--color-ink)]">{{ value.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{{ value.text }}</p>
        </article>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[10rem_10rem_10rem_10rem]">
        <figure
          v-for="(photo, index) in galleryPhotos"
          :key="photo.caption"
          :class="photo.layout"
          class="relative overflow-hidden rounded-3xl"
        >
          <img class="h-48 w-full object-cover sm:h-56 lg:h-full" :src="photo.src" :alt="photo.alt" />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            {{ photo.caption }}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  values: Array<{
    title: string
    text: string
    tone?: 'default' | 'soft'
  }>
}>()

const galleryPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80',
    alt: 'Recepcja przychodni weterynaryjnej',
    caption: 'Recepcja',
    layout: 'lg:col-span-4 lg:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Badanie pacjenta w gabinecie',
    caption: 'Gabinet',
    layout: 'lg:col-span-2 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1400&q=80',
    alt: 'Pacjent po badaniu kontrolnym w gabinecie',
    caption: 'Pacjenci',
    layout: 'lg:col-span-2 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80',
    alt: 'Wnętrze kliniki weterynaryjnej',
    caption: 'Wnętrze',
    layout: 'lg:col-span-3 lg:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=80',
    alt: 'Strefa diagnostyki',
    caption: 'Diagnostyka',
    layout: 'lg:col-span-3 lg:row-span-1',
  },
  {
    src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1400&q=80',
    alt: 'Poczekalnia przychodni weterynaryjnej',
    caption: 'Poczekalnia',
    layout: 'lg:col-span-3 lg:row-span-1',
  },
] as const
</script>
