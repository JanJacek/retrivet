<script setup lang="ts">
defineProps<{
  calendarLink: string
}>()
</script>

<template>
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
          :href="calendarLink"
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
        <p class="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Najbliższy wolny termin</p>
        <p class="mt-1 text-lg font-semibold">Wtorek, 12:40</p>
        <p class="text-sm text-[var(--color-muted)]">konsultacja internistyczna</p>
      </div>
    </div>
  </section>
</template>
