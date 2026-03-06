<template>
  <header class="mx-auto grid w-full max-w-7xl grid-cols-3 items-center px-5 py-6 sm:px-7 lg:px-10">
    <div class="flex items-center gap-3 justify-self-start">
      <div class="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-primary)] text-lg font-bold text-white">
        R
      </div>
      <div>
        <p class="font-serif text-xl font-semibold tracking-tight">Retrivet</p>
        <p class="text-xs text-[var(--color-muted)]">Przychodnia Weterynaryjna</p>
      </div>
    </div>
    <nav
      class="hidden h-10 items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 text-sm font-semibold md:flex md:justify-self-start"
    >
      <a
        href="/"
        class="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink)]"
        aria-label="Strona główna"
      >
        <i class="mdi mdi-home-outline text-base leading-none" aria-hidden="true" />
      </a>
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="item.href"
        :target="item.newTab ? '_blank' : undefined"
        :rel="item.newTab ? 'noopener noreferrer' : undefined"
        :class="
          activeNav === item.id
            ? 'inline-flex h-8 items-center rounded-full bg-[var(--color-primary)] px-4 text-white'
            : 'inline-flex h-8 items-center rounded-full px-4 text-[var(--color-muted)] transition hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink)]'
        "
        @click="activeNav = item.id"
      >
        {{ item.label }}
      </a>
    </nav>
    <div
      class="justify-self-end flex h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1 pl-3"
    >
      <a
        href="tel:+48123456789"
        class="hidden text-sm font-semibold text-[var(--color-ink)] transition hover:text-[var(--color-primary-strong)] lg:inline"
      >
        +48 123 456 789
      </a>
      <a
        href="/#kontakt"
        class="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-ink)]"
      >
        <i class="mdi mdi-phone text-base leading-none" aria-hidden="true" />
      </a>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const navItems = [
  { id: 'kontakt', label: 'Kontakt', href: '/#kontakt', newTab: false },
  { id: 'sklep', label: 'Sklep', href: '/sklep', newTab: false },
  { id: 'kariera', label: 'Kariera', href: '/kariera', newTab: false },
  { id: 'adopcja', label: 'Adopcja', href: '/adopcja', newTab: false },
] as const

const activeNav = ref<(typeof navItems)[number]['id'] | null>(null)
</script>
