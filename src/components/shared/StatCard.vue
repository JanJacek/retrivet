<template>
  <article
    :class="[
      'rounded-3xl p-7',
      tone === 'primary'
        ? 'bg-[var(--color-primary)] text-white'
        : tone === 'soft'
          ? 'bg-[var(--color-surface-soft)]'
          : 'bg-[var(--color-surface)] shadow-sm',
    ]"
  >
    <p
      :class="[
        'text-sm font-semibold uppercase tracking-[0.12em]',
        tone === 'primary' ? 'text-white/80' : 'text-[var(--color-muted)]',
      ]"
    >
      {{ title }}
    </p>
    <p class="mt-3 flex items-center gap-2 text-3xl font-semibold">
      <span>{{ value }}</span>
      <a
        v-if="ctaLabel && ctaHref"
        :href="ctaHref"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="ctaLabel"
        :title="ctaLabel"
        :class="[
          'inline-flex h-8 w-8 items-center justify-center rounded-full text-sm transition hover:opacity-90',
          tone === 'primary' ? 'bg-white text-[var(--color-primary-strong)]' : 'bg-[var(--color-ink)] text-white',
        ]"
      >
        <i :class="['mdi leading-none', ctaIcon || 'mdi-navigation-variant']" aria-hidden="true" />
      </a>
    </p>
    <p :class="['mt-3 text-sm', tone === 'primary' ? 'text-white/80' : 'text-[var(--color-muted)]']">
      {{ caption }}
    </p>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  value: string
  caption: string
  tone?: 'default' | 'soft' | 'primary'
  ctaLabel?: string
  ctaHref?: string
  ctaIcon?: string
}>()
</script>
