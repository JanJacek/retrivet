<template>
  <div class="min-h-screen pb-12">
    <SiteHeader />

    <main class="mx-auto w-full max-w-7xl space-y-10 px-5 sm:px-7 lg:px-10">
      <section class="relative overflow-hidden rounded-[2rem] bg-[var(--color-surface)] p-7 shadow-sm sm:p-10">
        <div class="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-[var(--color-primary)]/10" />
        <div class="pointer-events-none absolute -bottom-16 right-0 h-44 w-44 rounded-full bg-[var(--color-accent)]/18" />
        <p class="relative text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Adopcja
        </p>
        <h1 class="relative mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
          Pomagamy zwierzętom znaleźć bezpieczny dom
        </h1>
        <p class="relative mt-4 max-w-2xl text-[var(--color-muted)]">
          Wspieramy fundacje i domy tymczasowe. Przygotowujemy zwierzęta do adopcji i prowadzimy
          opiekunów przez pierwsze tygodnie po przyjęciu pupila.
        </p>
      </section>

      <section>
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Aktualnie do adopcji
        </p>
        <h2 class="mt-2 font-serif text-3xl">Poznaj podopiecznych</h2>
        <div class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="pet in pets"
            :key="pet.name"
            class="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4"
          >
            <img :src="pet.image" :alt="pet.name" class="h-52 w-full rounded-2xl object-cover" />
            <h3 class="mt-4 text-xl font-semibold">{{ pet.name }}</h3>
            <p class="mt-1 text-sm text-[var(--color-muted)]">{{ pet.details }}</p>
            <p class="mt-3 text-sm">{{ pet.note }}</p>
          </article>
        </div>
      </section>

      <section class="grid gap-4 md:grid-cols-3">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          class="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
            Krok {{ index + 1 }}
          </p>
          <h3 class="mt-2 text-lg font-semibold">{{ step.title }}</h3>
          <p class="mt-2 text-sm text-[var(--color-muted)]">{{ step.text }}</p>
        </article>
      </section>

      <section class="rounded-[2rem] bg-[var(--color-ink)] p-7 text-white sm:p-10">
        <h2 class="font-serif text-3xl">Chcesz adoptować?</h2>
        <p class="mt-3 max-w-2xl text-white/80">
          Napisz do nas z krótkim opisem warunków domowych i doświadczenia. Umówimy konsultację,
          aby dobrać zwierzę do Twojego trybu życia.
        </p>
        <div class="mt-5 flex flex-wrap gap-3">
          <a
            href="mailto:adopcja@retrivet.pl?subject=Adopcja%20-%20Retrivet"
            class="inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)]"
          >
            Napisz do nas
          </a>
          <a
            href="tel:+48123456789"
            class="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white"
          >
            +48 123 456 789
          </a>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'

const pets = [
  {
    name: 'Luna',
    details: 'Kotka, 2 lata, po zabiegu stomatologicznym',
    note: 'Spokojna, szuka cichego domu bez małych dzieci.',
    image:
      'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Borys',
    details: 'Pies, 4 lata, po rehabilitacji ortopedycznej',
    note: 'Energiczny, najlepiej odnajduje się przy regularnych spacerach.',
    image:
      'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Mila',
    details: 'Kotka, 1 rok, po leczeniu internistycznym',
    note: 'Towarzyska, dobrze dogaduje się z innymi kotami.',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=80',
  },
] as const

const steps = [
  {
    title: 'Rozmowa wstępna',
    text: 'Ustalamy potrzeby i warunki, jakie możesz zapewnić zwierzęciu.',
  },
  {
    title: 'Spotkanie zapoznawcze',
    text: 'Umawiamy kontakt z podopiecznym i omawiamy plan opieki.',
  },
  {
    title: 'Wsparcie po adopcji',
    text: 'Zapewniamy konsultacje kontrolne i wskazówki na start.',
  },
] as const
</script>
