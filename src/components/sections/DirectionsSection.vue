<template>
  <section id="dojazd" class="py-10">
    <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
      Sekcja 8 • Jak dojechać
    </p>
    <h2 class="mt-2 font-serif text-3xl">Dojazd do przychodni Retrivet</h2>

    <div class="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div class="space-y-4">
        <article class="rounded-3xl bg-[var(--color-surface)] p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Samochodem
          </p>
          <p class="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            Wpisz w nawigacji: <strong class="text-[var(--color-ink)]">ul. Leśna 12, Warszawa</strong>.
            Przy przychodni dostępny jest parking dla klientów.
          </p>
        </article>

        <article class="rounded-3xl bg-[var(--color-surface-soft)] p-5">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Komunikacją miejską
          </p>
          <p class="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            Najbliższy przystanek: <strong class="text-[var(--color-ink)]">Leśna / Klinika</strong>
            (linie 123, 178). Od przystanku do wejścia około 3 min pieszo.
          </p>
        </article>

        <article class="rounded-3xl bg-[var(--color-surface)] p-5 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Dla opiekunów ze zwierzętami
          </p>
          <p class="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            Wejście jest bezprogowe. Przed wizytą w nagłych przypadkach zadzwoń, a przygotujemy
            zespół i skrócimy czas oczekiwania.
          </p>
        </article>
      </div>

      <div class="overflow-hidden rounded-3xl bg-[var(--color-surface)] p-3 shadow-sm">
        <img
          class="h-72 w-full rounded-2xl object-cover lg:h-[25.5rem]"
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1500&q=80"
          alt="Mapa i dojazd do przychodni weterynaryjnej"
        />
        <div class="mt-3 flex flex-wrap gap-2">
          <a
            href="https://maps.google.com/?q=ul.+Le%C5%9Bna+12+Warszawa"
            target="_blank"
            rel="noopener"
            class="rounded-full bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-white"
          >
            Otwórz w mapach
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
