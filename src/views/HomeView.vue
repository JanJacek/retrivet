<template>
  <div class="min-h-screen pb-12">
    <SiteHeader />

    <main class="mx-auto w-full max-w-7xl space-y-8 px-5 sm:px-7 lg:space-y-10 lg:px-10">
      <HeroSection :calendar-link="calendarLink" />
      <TrustStatsSection :stats="trustStats" />
      <ServicesSection :services="services" />
      <EmergencySection />
      <ClinicSection :values="clinicValues" />
      <TeamSection :team="team" />
      <PatientsSection />
      <DirectionsSection />
      <ContactSection />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { gsap, initMagicScroll } from '@/lib/magic-scroll'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import ClinicSection from '@/components/sections/ClinicSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import DirectionsSection from '@/components/sections/DirectionsSection.vue'
import EmergencySection from '@/components/sections/EmergencySection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PatientsSection from '@/components/sections/PatientsSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import TeamSection from '@/components/sections/TeamSection.vue'
import TrustStatsSection from '@/components/sections/TrustStatsSection.vue'

const sectionThemes = [
  { id: 'start', bg: '#ecf5f0', spot1: '#cce9dd', spot2: '#c3e2d6' },
  { id: 'zaufanie', bg: '#e9f6ee', spot1: '#bfe6d2', spot2: '#b4dccf' },
  { id: 'uslugi', bg: '#f8f2e3', spot1: '#ecdcae', spot2: '#e4d29d' },
  { id: 'nagla-pomoc', bg: '#e7effa', spot1: '#bdd3f2', spot2: '#b0c6e8' },
  { id: 'klinika', bg: '#eaf0fa', spot1: '#c4d3ee', spot2: '#b8c6e3' },
  { id: 'zespol', bg: '#f2ecfb', spot1: '#d9c9f0', spot2: '#ccbae6' },
  { id: 'pacjenci', bg: '#fff5dd', spot1: '#ffe2a3', spot2: '#cdeeff' },
  { id: 'dojazd', bg: '#edf2f6', spot1: '#cad8e4', spot2: '#bdcfdd' },
  { id: 'kontakt', bg: '#ecf5f0', spot1: '#cce9dd', spot2: '#c3e2d6' },
] as const

let themeCtx: gsap.Context | null = null

const calendarLink = '[TU_WSTAW_LINK_KALENDARZA]'

const trustStats = [
  {
    title: 'Dni otwarcia',
    value: '6 dni w tygodniu',
    caption: 'poniedziałek - sobota (w tygodniu)',
    tone: 'default' as const,
  },
  {
    title: 'Godziny otwarcia',
    value: '08:00 - 20:00',
    caption: 'pon. - pt. | sobota: 09:00 - 14:00',
    tone: 'soft' as const,
  },
  {
    title: 'Dojazd',
    value: 'ul. Weterynaryjna 12',
    caption: '00-000 Warszawa',
    tone: 'soft' as const,
    ctaLabel: 'Nawiguj',
    ctaHref: 'https://maps.google.com/?q=ul.+Weterynaryjna+12+Warszawa',
    ctaIcon: 'mdi-navigation-variant',
  },
]

const services = [
  { name: 'Profilaktyka i szczepienia', category: 'Profilaktyka' },
  { name: 'Bilans zdrowia psa i kota', category: 'Profilaktyka' },
  { name: 'Odrobaczanie i ochrona przeciwpasożytnicza', category: 'Profilaktyka' },
  { name: 'Interna i diagnostyka laboratoryjna', category: 'Diagnostyka' },
  { name: 'USG jamy brzusznej', category: 'Diagnostyka' },
  { name: 'RTG cyfrowe na miejscu', category: 'Diagnostyka' },
  { name: 'EKG i konsultacje kardiologiczne', category: 'Diagnostyka' },
  { name: 'Chirurgia miękka i zabiegi planowe', category: 'Zabiegi' },
  { name: 'Kastracja i sterylizacja', category: 'Zabiegi' },
  { name: 'Stomatologia zwierząt', category: 'Zabiegi' },
  { name: 'Leczenie ran i opatrunki specjalistyczne', category: 'Zabiegi' },
  { name: 'Hospitalizacja dzienna pacjentów', category: 'Opieka stała' },
  { name: 'Kontrola pooperacyjna i zmiana opatrunków', category: 'Zabiegi' },
  { name: 'Profilaktyczne badania senioralne 7+', category: 'Profilaktyka' },
  { name: 'Konsultacje dermatologiczne', category: 'Diagnostyka' },
  { name: 'Pakiet badań przedzabiegowych', category: 'Diagnostyka' },
  { name: 'Plan szczepień dla szczeniąt i kociąt', category: 'Profilaktyka' },
  { name: 'Porady dietetyczne i opieka senioralna', category: 'Opieka stała' },
  { name: 'Prowadzenie pacjentów przewlekle chorych', category: 'Opieka stała' },
  { name: 'Konsultacje behawioralne', category: 'Opieka stała' },
]

const clinicValues = [
  {
    title: 'Nasza misja',
    text: 'Tworzymy przyjazną i spokojną atmosferę, która wspiera leczenie oraz dobre samopoczucie zwierząt. Dbamy o komfort pacjentów na każdym etapie wizyty, dlatego zapewniamy osobną poczekalnię dla psów i osobną dla kotów, aby ograniczyć stres i zwiększyć poczucie bezpieczeństwa.',
    tone: 'default' as const,
  },
  {
    title: 'Nasze cele',
    text: 'Stawiamy na pełną transparentność cen i usług. Zależy nam, aby właściciel zwierzęcia dokładnie wiedział, za co płaci i dlaczego proponujemy konkretne badania lub leczenie. Każdy plan terapii wyjaśniamy krok po kroku, wskazując możliwe opcje oraz uzasadnienie decyzji medycznych.',
    tone: 'soft' as const,
  },
  {
    title: 'Nasza filozofia',
    text: 'Wykorzystujemy wiedzę i doświadczenie naszych lekarzy, wspólnie nadzorując każdy proces leczenia. Pracujemy zespołowo i konsultujemy przypadki między sobą, aby korzystać z efektu synergii oraz zapewniać pacjentom możliwie najlepszą opiekę.',
    tone: 'default' as const,
  },
  {
    title: 'Nasze podejście',
    text: 'Budujemy relację opartą na zaufaniu i stałym kontakcie z opiekunem. Po każdej wizycie przekazujemy jasne zalecenia do domu, a w trakcie terapii monitorujemy postępy, aby leczenie było skuteczne, bezpieczne i dopasowane do potrzeb konkretnego zwierzęcia.',
    tone: 'soft' as const,
  },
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
  {
    name: 'lek. wet. Katarzyna Nowak',
    role: 'Dermatologia',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Piotr Zielinski',
    role: 'Kardiologia',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Marta Wisniewska',
    role: 'Stomatologia',
    image:
      'https://images.unsplash.com/photo-1594824475544-3fa0f3b63f32?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Tomasz Lewandowski',
    role: 'Ortopedia',
    image:
      'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Joanna Kowalczyk',
    role: 'Onkologia',
    image:
      'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Adam Wrobel',
    role: 'Neurologia',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Ewa Kaminska',
    role: 'Okulistyka',
    image:
      'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Pawel Maj',
    role: 'Anestezjologia',
    image:
      'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Monika Sikora',
    role: 'Behawiorystyka',
    image:
      'https://images.unsplash.com/photo-1614436163996-25cee5f54290?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Grzegorz Kaczmarek',
    role: 'Chirurgia miękka',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Alicja Baran',
    role: 'Interna',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Rafal Dudek',
    role: 'USG',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Natalia Czarnecka',
    role: 'Diagnostyka laboratoryjna',
    image:
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'lek. wet. Michal Jablonski',
    role: 'Ortopedia',
    image:
      'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=900&q=80',
  },
]

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  initMagicScroll()

  themeCtx = gsap.context(() => {
    for (const theme of sectionThemes) {
      const section = document.getElementById(theme.id)
      if (!section) {
        continue
      }

      gsap.to(':root', {
        '--color-bg': theme.bg,
        '--bg-spot-1': theme.spot1,
        '--bg-spot-2': theme.spot2,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 68%',
          end: 'bottom 32%',
          scrub: true,
        },
      })
    }
  })
})

onUnmounted(() => {
  themeCtx?.revert()
  themeCtx = null
})
</script>
