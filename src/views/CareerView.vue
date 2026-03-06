<template>
  <div class="min-h-screen pb-12">
    <SiteHeader />

    <main class="mx-auto w-full max-w-7xl space-y-10 px-5 sm:px-7 lg:px-10">
      <section class="relative overflow-hidden rounded-[2rem] bg-[var(--color-surface)] p-7 shadow-sm sm:p-10">
        <div class="pointer-events-none absolute -left-16 -top-20 h-52 w-52 rounded-full bg-[var(--color-primary)]/10" />
        <div class="pointer-events-none absolute -bottom-16 right-0 h-44 w-44 rounded-full bg-[var(--color-accent)]/18" />
        <p class="relative text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Kariera
        </p>
        <h1 class="relative mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
          Dołącz do zespołu Retrivet
        </h1>
        <p class="relative mt-4 max-w-2xl text-[var(--color-muted)]">
          Szukamy osób, które łączą wiedzę medyczną z empatią do zwierząt i opiekunów. Pracujemy
          zespołowo, wspieramy rozwój i jasno komunikujemy ścieżki awansu.
        </p>
      </section>

      <section id="otwarte-stanowiska">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sekcja 1
        </p>
        <h2 class="mt-2 font-serif text-3xl">Otwarte stanowiska</h2>
        <div class="mt-5 grid gap-4 md:grid-cols-2">
          <article
            v-for="job in jobs"
            :key="job.title"
            class="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
              {{ job.mode }}
            </p>
            <h3 class="mt-2 text-xl font-semibold">{{ job.title }}</h3>
            <p class="mt-2 text-sm text-[var(--color-muted)]">{{ job.details }}</p>
            <a
              class="mt-4 inline-flex rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
              href="mailto:kariera@retrivet.pl?subject=Aplikacja%20-%20Retrivet"
            >
              Aplikuj
            </a>
          </article>
        </div>
      </section>

      <section id="wspolpraca-ze-specjalistami" class="rounded-[2rem] bg-[var(--color-ink)] p-7 text-white sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">Sekcja 2</p>
        <h2 class="mt-2 font-serif text-3xl">Współpraca ze specjalistami</h2>
        <p class="mt-4 max-w-3xl text-white/80">
          Regularnie konsultujemy przypadki z ekspertami z kardiologii, dermatologii, onkologii i
          chirurgii. Jeśli prowadzisz praktykę specjalistyczną, zapraszamy do współpracy konsultacyjnej.
        </p>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article
            v-for="item in collaboration"
            :key="item.title"
            class="rounded-2xl bg-white/10 p-5"
          >
            <h3 class="text-lg font-semibold">{{ item.title }}</h3>
            <p class="mt-2 text-sm text-white/80">{{ item.text }}</p>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'

const jobs = [
  {
    title: 'Lekarz weterynarii - interna',
    mode: 'Pełny etat',
    details: 'Prowadzenie konsultacji internistycznych, planów leczenia i opieki kontrolnej.',
  },
  {
    title: 'Technik weterynarii',
    mode: 'Pełny etat',
    details: 'Wsparcie lekarzy, opieka nad pacjentami i przygotowanie do procedur diagnostycznych.',
  },
  {
    title: 'Lekarz weterynarii - chirurgia',
    mode: 'Część etatu',
    details: 'Zabiegi planowe, konsultacje okołooperacyjne i współpraca z anestezjologiem.',
  },
  {
    title: 'Recepcja medyczna',
    mode: 'Pełny etat',
    details: 'Kontakt z opiekunami, koordynacja grafiku i wsparcie procesu rejestracji.',
  },
] as const

const collaboration = [
  {
    title: 'Konsylia przypadków',
    text: 'Stałe sloty konsultacyjne dla specjalistów zewnętrznych.',
  },
  {
    title: 'Wspólne protokoły',
    text: 'Ujednolicone standardy diagnostyki i prowadzenia terapii.',
  },
  {
    title: 'Dyżury eksperckie',
    text: 'Elastyczny model współpracy dla lekarzy konsultujących.',
  },
] as const
</script>
