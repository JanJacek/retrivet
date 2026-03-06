<template>
  <section id="klinika" class="py-14">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 5 • Nasza klinika
    </p>
    <h2 class="mt-2 font-serif text-3xl">Miejsce, które tworzymy razem z opiekunami zwierząt</h2>
    <div class="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div class="space-y-4">
        <div v-for="value in values" :key="value.title">
          <ValueCard :title="value.title" :text="value.text" :tone="value.tone" />
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[10rem_10rem_10rem_10rem]">
        <figure class="relative overflow-hidden rounded-3xl lg:col-span-4 lg:row-span-2">
          <img
            class="h-52 w-full object-cover sm:h-64 lg:h-full"
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80"
            alt="Recepcja przychodni weterynaryjnej"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Recepcja
          </figcaption>
        </figure>

        <figure class="relative overflow-hidden rounded-3xl lg:col-span-2 lg:row-span-1">
          <img
            class="h-48 w-full object-cover sm:h-56 lg:h-full"
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80"
            alt="Badanie pacjenta w gabinecie"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Gabinet
          </figcaption>
        </figure>

        <figure class="relative overflow-hidden rounded-3xl lg:col-span-2 lg:row-span-1">
          <img
            class="h-48 w-full object-cover sm:h-56 lg:h-full"
            src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1400&q=80"
            alt="Pacjent po badaniu kontrolnym w gabinecie"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Pacjenci
          </figcaption>
        </figure>

        <figure class="relative overflow-hidden rounded-3xl lg:col-span-3 lg:row-span-2">
          <img
            class="h-48 w-full object-cover sm:h-56 lg:h-full"
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1400&q=80"
            alt="Wnętrze kliniki weterynaryjnej"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Wnętrze
          </figcaption>
        </figure>

        <figure class="relative overflow-hidden rounded-3xl lg:col-span-3 lg:row-span-1">
          <img
            class="h-48 w-full object-cover sm:h-56 lg:h-full"
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=80"
            alt="Strefa diagnostyki"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Diagnostyka
          </figcaption>
        </figure>

        <figure class="relative overflow-hidden rounded-3xl lg:col-span-3 lg:row-span-1">
          <img
            class="h-48 w-full object-cover sm:h-56 lg:h-full"
            src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1400&q=80"
            alt="Poczekalnia przychodni weterynaryjnej"
          />
          <figcaption class="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">
            Poczekalnia
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ValueCard from '@/components/shared/ValueCard.vue'

const props = defineProps<{
  values: Array<{
    title: string
    text: string
    tone?: 'default' | 'soft'
  }>
}>()
</script>
