<template>
  <div class="min-h-screen pb-12">
    <SiteHeader />

    <main class="mx-auto w-full max-w-7xl space-y-10 px-5 sm:px-7 lg:px-10">
      <section class="relative overflow-hidden rounded-[2rem] bg-[var(--color-surface)] p-7 shadow-sm sm:p-10">
        <div class="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[var(--color-primary)]/10" />
        <div class="pointer-events-none absolute -bottom-20 right-0 h-52 w-52 rounded-full bg-[var(--color-accent)]/18" />
        <p class="relative text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sklep Retrivet
        </p>
        <h1 class="relative mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
          Produkty polecane przez naszych lekarzy
        </h1>
        <p class="relative mt-4 max-w-2xl text-[var(--color-muted)]">
          Karmy weterynaryjne, suplementy i pielęgnacja dobrane do diagnozy i wieku pacjenta.
          Każdy produkt możesz odebrać w przychodni albo zamówić z konsultacją telefoniczną.
        </p>
        <div class="relative mt-6 flex flex-wrap gap-3">
          <a
            href="tel:+48123456789"
            class="inline-flex items-center rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Zamów telefonicznie
          </a>
          <a
            href="/#kontakt"
            class="inline-flex items-center rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)]"
          >
            Zapytaj o dostępność
          </a>
        </div>
      </section>

      <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="category in categories"
          :key="category.title"
          class="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-muted)]">
            {{ category.kicker }}
          </p>
          <h2 class="mt-2 text-lg font-semibold">{{ category.title }}</h2>
          <p class="mt-2 text-sm text-[var(--color-muted)]">{{ category.text }}</p>
        </article>
      </section>

      <section>
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
              Bestsellery
            </p>
            <h2 class="mt-2 font-serif text-3xl">Najczęściej wybierane produkty</h2>
          </div>
          <a href="/#kontakt" class="text-sm font-semibold text-[var(--color-primary)]">Zobacz pełny cennik</a>
        </div>

        <div class="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <article
            v-for="product in products"
            :key="product.name"
            class="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4"
          >
            <div class="overflow-hidden rounded-2xl">
              <img :src="product.image" :alt="product.name" class="h-48 w-full object-cover" />
            </div>
            <div class="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 class="text-base font-semibold">{{ product.name }}</h3>
                <p class="mt-1 text-sm text-[var(--color-muted)]">{{ product.description }}</p>
              </div>
              <p class="rounded-full bg-[var(--color-surface-soft)] px-3 py-1 text-sm font-semibold">
                {{ product.price }}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section class="rounded-[2rem] bg-[var(--color-ink)] p-7 text-white sm:p-10">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-white/70">Jak zamawiać</p>
        <div class="mt-5 grid gap-4 md:grid-cols-3">
          <article
            v-for="(step, index) in orderSteps"
            :key="step.title"
            class="rounded-2xl bg-white/10 p-5"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.1em] text-white/70">Krok {{ index + 1 }}</p>
            <h3 class="mt-2 text-lg font-semibold">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-white/80">{{ step.text }}</p>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'

const categories = [
  {
    kicker: 'Kategoria 1',
    title: 'Diety weterynaryjne',
    text: 'Karmy specjalistyczne dla pacjentów z problemami nerek, wątroby i układu pokarmowego.',
  },
  {
    kicker: 'Kategoria 2',
    title: 'Suplementacja',
    text: 'Preparaty wspierające stawy, skórę, odporność i rekonwalescencję po zabiegach.',
  },
  {
    kicker: 'Kategoria 3',
    title: 'Pielęgnacja',
    text: 'Szampony dermatologiczne, preparaty do uszu i higieny jamy ustnej psów oraz kotów.',
  },
  {
    kicker: 'Kategoria 4',
    title: 'Profilaktyka',
    text: 'Ochrona przeciwkleszczowa i przeciwpchelna dobierana do masy ciała i trybu życia.',
  },
] as const

const products = [
  {
    name: 'Vet Gastro Balance 2 kg',
    description: 'Dieta dla wrażliwego przewodu pokarmowego.',
    price: '139 zł',
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Joint Flex Plus 120 tabletek',
    description: 'Wsparcie stawów dla psów aktywnych i seniorów.',
    price: '98 zł',
    image:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Dermacare Shampoo 250 ml',
    description: 'Szampon dla skóry wrażliwej i skłonnej do podrażnień.',
    price: '54 zł',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Dental Clean Set',
    description: 'Pasta i szczoteczka do codziennej higieny zębów.',
    price: '42 zł',
    image:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Cat Calm Support 30 saszetek',
    description: 'Suplement wspierający adaptację i redukcję napięcia.',
    price: '67 zł',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'TickGuard Spot-On',
    description: 'Profilaktyka przeciw kleszczom i pchłom.',
    price: '49 zł',
    image:
      'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80',
  },
] as const

const orderSteps = [
  {
    title: 'Wybierz produkt',
    text: 'Skontaktuj się z recepcją lub wpisz listę produktów w formularzu kontaktowym.',
  },
  {
    title: 'Potwierdź dostępność',
    text: 'Wracamy z informacją tego samego dnia i proponujemy termin odbioru.',
  },
  {
    title: 'Odbierz lub zamów konsultację',
    text: 'Przy odbiorze możesz od razu omówić dawkowanie z lekarzem dyżurnym.',
  },
] as const
</script>
