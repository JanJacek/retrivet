<script setup lang="ts">
const services = [
  'Profilaktyka i szczepienia',
  'Interna i diagnostyka laboratoryjna',
  'USG oraz RTG na miejscu',
  'Chirurgia miękka i zabiegi planowe',
  'Stomatologia zwierząt',
  'Porady dietetyczne i opieka senioralna',
]

const team = [
  {
    name: 'lek. wet. Anna Krawiec',
    role: 'Interna, USG',
    image:
      'https://images.unsplash.com/photo-1594824475317-17bb4b85c04d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Michał Sobczak',
    role: 'Chirurgia miękka',
    image:
      'https://images.unsplash.com/photo-1612531385446-f7b3b4b2bcd3?auto=format&fit=crop&w=900&q=80',
  },
]
</script>

<template>
  <div class="min-h-screen pb-12">
    <header
      class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8"
    >
      <div class="flex items-center gap-3">
        <div
          class="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-primary)] text-lg font-bold text-white"
        >
          R
        </div>
        <div>
          <p class="font-serif text-xl font-semibold tracking-tight">Retrivet</p>
          <p class="text-xs text-[var(--color-muted)]">Przychodnia Weterynaryjna</p>
        </div>
      </div>
      <a
        href="#kontakt"
        class="rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-strong)]"
      >
        Umów wizytę
      </a>
    </header>

    <main class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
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
              href="[TU_WSTAW_LINK_KALENDARZA]"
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
            <p class="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Najbliższy wolny termin
            </p>
            <p class="mt-1 text-lg font-semibold">Wtorek, 12:40</p>
            <p class="text-sm text-[var(--color-muted)]">konsultacja internistyczna</p>
          </div>
        </div>
      </section>

      <section id="zaufanie" class="grid gap-4 py-10 sm:grid-cols-3">
        <article class="rounded-3xl bg-[var(--color-surface)] p-6 shadow-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Dni otwarcia
          </p>
          <p class="mt-2 text-3xl font-semibold">6 dni w tygodniu</p>
          <p class="mt-2 text-sm text-[var(--color-muted)]">poniedziałek - sobota (w tygodniu)</p>
        </article>
        <article class="rounded-3xl bg-[var(--color-surface-soft)] p-6">
          <p class="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Godziny otwarcia
          </p>
          <p class="mt-2 text-3xl font-semibold">08:00 - 20:00</p>
          <p class="mt-2 text-sm text-[var(--color-muted)]">pon. - pt. | sobota: 09:00 - 14:00</p>
        </article>
        <article class="rounded-3xl bg-[var(--color-primary)] p-6 text-white">
          <p class="text-sm font-semibold uppercase tracking-[0.12em] text-white/80">
            Doświadczenie
          </p>
          <p class="mt-2 text-3xl font-semibold">14+ lat praktyki</p>
          <p class="mt-2 text-sm text-white/80">zespół lekarzy i techników weterynarii</p>
        </article>
      </section>

      <section id="uslugi" class="grid gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="lg:order-2">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Sekcja 3 • Usługi
          </p>
          <h2 class="mt-2 font-serif text-3xl sm:text-4xl">
            Kompleksowe leczenie w jednej przychodni
          </h2>
          <ul class="mt-6 grid gap-3 sm:grid-cols-2">
            <li
              v-for="item in services"
              :key="item"
              class="rounded-2xl bg-[var(--color-surface)] p-4 shadow-sm"
            >
              {{ item }}
            </li>
          </ul>
        </div>
        <img
          class="h-[22rem] w-full rounded-[2rem] object-cover lg:order-1 lg:h-full"
          src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1200&q=80"
          alt="Pies podczas badania w gabinecie"
        />
      </section>

      <section
        id="nagla-pomoc"
        class="relative overflow-hidden rounded-[2rem] bg-[var(--color-ink)] px-6 py-10 text-white sm:px-10 sm:py-12"
      >
        <div class="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/10" />
        <div
          class="absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-[var(--color-accent)]/35"
        />
        <div class="relative grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
              Sekcja 4 • Nagłe przypadki
            </p>
            <h2 class="mt-3 font-serif text-3xl sm:text-4xl">
              Szybka pomoc, gdy liczy się każda minuta
            </h2>
            <p class="mt-4 max-w-2xl text-white/80">
              W przypadku duszności, urazu lub nagłego osłabienia zadzwoń przed przyjazdem.
              Przygotujemy zespół i salę zabiegową.
            </p>
          </div>
          <div
            class="justify-self-start rounded-2xl bg-white/95 p-5 text-[var(--color-ink)] sm:justify-self-end"
          >
            <p class="text-sm text-[var(--color-muted)]">Telefon alarmowy</p>
            <p class="mt-1 text-2xl font-semibold">+48 987 654 321</p>
          </div>
        </div>
      </section>

      <section id="klinika" class="py-10">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sekcja 5 • Nasza klinika
        </p>
        <h2 class="mt-2 font-serif text-3xl">
          Miejsce, które tworzymy razem z opiekunami zwierząt
        </h2>
        <div class="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div class="space-y-4">
            <article class="rounded-3xl bg-[var(--color-surface)] p-5 shadow-sm">
              <p
                class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
              >
                Nasza misja
              </p>
              <p class="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Tworzymy przyjazną i spokojną atmosferę, która wspiera leczenie oraz dobre
                samopoczucie zwierząt. Dbamy o komfort pacjentów na każdym etapie wizyty, dlatego
                zapewniamy osobną poczekalnię dla psów i osobną dla kotów, aby ograniczyć stres i
                zwiększyć poczucie bezpieczeństwa.
              </p>
            </article>
            <article class="rounded-3xl bg-[var(--color-surface-soft)] p-5">
              <p
                class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
              >
                Nasze cele
              </p>
              <p class="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Stawiamy na pełną transparentność cen i usług. Zależy nam, aby właściciel zwierzęcia
                dokładnie wiedział, za co płaci i dlaczego proponujemy konkretne badania lub
                leczenie. Każdy plan terapii wyjaśniamy krok po kroku, wskazując możliwe opcje oraz
                uzasadnienie decyzji medycznych.
              </p>
            </article>
            <article class="rounded-3xl bg-[var(--color-surface)] p-5 shadow-sm">
              <p
                class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
              >
                Nasza filozofia
              </p>
              <p class="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Wykorzystujemy wiedzę i doświadczenie naszych lekarzy, wspólnie nadzorując każdy
                proces leczenia. Pracujemy zespołowo i konsultujemy przypadki między sobą, aby
                korzystać z efektu synergii oraz zapewniać pacjentom możliwie najlepszą opiekę.
              </p>
            </article>
            <article class="rounded-3xl bg-[var(--color-surface-soft)] p-5">
              <p
                class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]"
              >
                Nasze podejście
              </p>
              <p class="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Budujemy relację opartą na zaufaniu i stałym kontakcie z opiekunem. Po każdej
                wizycie przekazujemy jasne zalecenia do domu, a w trakcie terapii monitorujemy
                postępy, aby leczenie było skuteczne, bezpieczne i dopasowane do potrzeb konkretnego
                zwierzęcia.
              </p>
            </article>
          </div>

          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <img
              class="h-56 w-full rounded-3xl object-cover sm:h-64 lg:h-72"
              src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80"
              alt="Recepcja kliniki weterynaryjnej"
            />
            <img
              class="h-56 w-full rounded-3xl object-cover sm:h-64 lg:ml-8 lg:h-80"
              src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1400&q=80"
              alt="Kot podczas badania kontrolnego"
            />
          </div>
        </div>
      </section>

      <section id="zespol" class="grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Sekcja 6 • Zespół
          </p>
          <h2 class="mt-2 font-serif text-3xl">Lekarze, którym możesz zaufać</h2>
          <p class="mt-4 max-w-xl text-[var(--color-muted)]">
            Pracujemy w małym, stałym składzie. Dzięki temu znamy historię pacjentów i skracamy czas
            diagnozy.
          </p>
        </div>
        <div class="space-y-4">
          <article
            v-for="person in team"
            :key="person.name"
            class="grid grid-cols-[5rem_1fr] items-center gap-4 rounded-2xl bg-[var(--color-surface)] p-4 shadow-sm"
          >
            <img
              :src="person.image"
              :alt="person.name"
              class="h-20 w-20 rounded-2xl object-cover"
            />
            <div>
              <p class="font-semibold">{{ person.name }}</p>
              <p class="text-sm text-[var(--color-muted)]">{{ person.role }}</p>
            </div>
          </article>
        </div>
      </section>

      <section id="kontakt" class="grid gap-6 py-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div class="rounded-3xl bg-[var(--color-surface)] p-6 shadow-sm">
          <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Sekcja 7 • Kontakt
          </p>
          <h2 class="mt-2 font-serif text-3xl">Umów wizytę</h2>
          <p class="mt-4 text-[var(--color-muted)]">ul. Leśna 12, 00-000 Warszawa</p>
          <p class="text-[var(--color-muted)]">Pon - Pt: 08:00 - 20:00, Sob: 09:00 - 14:00</p>
          <a
            href="mailto:kontakt@retrivet.pl"
            class="mt-6 inline-block rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-strong)]"
          >
            kontakt@retrivet.pl
          </a>
        </div>

        <img
          class="h-72 w-full rounded-[2rem] object-cover lg:h-full"
          src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1300&q=80"
          alt="Poczekalnia przychodni weterynaryjnej"
        />
      </section>
    </main>
  </div>
</template>
