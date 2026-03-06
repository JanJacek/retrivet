<template>
  <section ref="statsSection" id="zaufanie" class="grid gap-4 pb-8 pt-6 sm:grid-cols-3">
    <div
      v-for="(stat, index) in stats"
      :key="stat.title"
      :ref="(el) => setCardRef(el, index)"
      class="will-change-[opacity,transform]"
    >
      <StatCard
        :title="stat.title"
        :value="stat.value"
        :caption="stat.caption"
        :tone="stat.tone"
        :cta-label="stat.ctaLabel"
        :cta-href="stat.ctaHref"
        :cta-icon="stat.ctaIcon"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap, initMagicScroll } from '@/lib/magic-scroll'
import StatCard from '@/components/shared/StatCard.vue'

defineProps<{
  stats: Array<{
    title: string
    value: string
    caption: string
    tone?: 'default' | 'soft' | 'primary'
    ctaLabel?: string
    ctaHref?: string
    ctaIcon?: string
  }>
}>()

const statsSection = ref<HTMLElement | null>(null)
const cardRefs = ref<Array<HTMLElement | null>>([])

let ctx: gsap.Context | null = null

function setCardRef(el: Element | { $el?: Element } | null, index: number) {
  const target = el instanceof HTMLElement ? el : el && '$el' in el ? el.$el : null
  if (!(target instanceof HTMLElement)) {
    return
  }
  cardRefs.value[index] = target
}

onMounted(() => {
  if (!statsSection.value || cardRefs.value.length === 0) {
    return
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  initMagicScroll()

  ctx = gsap.context(() => {
    const cards = cardRefs.value.filter((card): card is HTMLElement => Boolean(card))

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: statsSection.value,
        start: 'top 70%',
        end: 'bottom 25%',
        scrub: true,
      },
    })

    const cardsInReverseOrder = [...cards].reverse()

    cardsInReverseOrder.forEach((card, index) => {
      timeline.to(
        card,
        {
          opacity: 0,
          y: -26,
          scale: 0.96,
          ease: 'none',
          duration: 0.24,
        },
        0.06 + index * 0.12,
      )
    })

    timeline.to(
      statsSection.value,
      {
        paddingBottom: '0.75rem',
        marginBottom: '-110px',
        y: -36,
        ease: 'none',
        duration: 0.45,
      },
      0.35,
    )
  }, statsSection)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>
