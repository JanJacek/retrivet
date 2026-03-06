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
      <section id="sklep" class="py-14">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sekcja 9 • Sklep
        </p>
        <h2 class="mt-2 font-serif text-3xl">Sklep i produkty dla pacjentów</h2>
        <p class="mt-4 max-w-3xl text-[var(--color-muted)]">
          W sklepie przy przychodni znajdziesz karmy weterynaryjne, suplementy, preparaty
          pielęgnacyjne i akcesoria rekomendowane przez naszych lekarzy.
        </p>
      </section>
      <section id="kariera" class="py-14">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sekcja 10 • Kariera
        </p>
        <h2 class="mt-2 font-serif text-3xl">Dołącz do zespołu Retrivet</h2>
        <p class="mt-4 max-w-3xl text-[var(--color-muted)]">
          Szukamy lekarzy weterynarii, techników i osób do rejestracji, które chcą pracować w
          nowoczesnej, empatycznej przychodni. Wyślij CV na adres:
          <a class="font-semibold text-[var(--color-ink)]" href="mailto:kariera@retrivet.pl">kariera@retrivet.pl</a>.
        </p>
      </section>
      <section id="adopcja" class="py-14">
        <p class="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Sekcja 11 • Adopcja
        </p>
        <h2 class="mt-2 font-serif text-3xl">Wspieramy odpowiedzialną adopcję</h2>
        <p class="mt-4 max-w-3xl text-[var(--color-muted)]">
          Współpracujemy z lokalnymi fundacjami i domami tymczasowymi. Pomagamy w przygotowaniu
          zwierząt do adopcji, profilaktyce oraz konsultacjach zdrowotnych po przyjęciu pupila do domu.
        </p>
      </section>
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
import ServicesSection from '@/components/sections/ServicesSection.vue'
import TeamSection from '@/components/sections/TeamSection.vue'
import TrustStatsSection from '@/components/sections/TrustStatsSection.vue'

const sectionThemes = [
  { id: 'start', bg: '#f5f8f6', spot1: '#e7f4ee', spot2: '#dff2ee' },
  { id: 'zaufanie', bg: '#f1f8f3', spot1: '#def3e8', spot2: '#d6ecea' },
  { id: 'uslugi', bg: '#f7f6f1', spot1: '#f0eee0', spot2: '#ece8d6' },
  { id: 'nagla-pomoc', bg: '#edf3f9', spot1: '#dbe9f8', spot2: '#d5e2f3' },
  { id: 'klinika', bg: '#f2f5fa', spot1: '#e0e9f6', spot2: '#d9e0f1' },
  { id: 'zespol', bg: '#f6f3fa', spot1: '#e9e2f4', spot2: '#e2d9ee' },
  { id: 'sklep', bg: '#f8f4ee', spot1: '#f3e7d8', spot2: '#efdfd0' },
  { id: 'kariera', bg: '#f0f8f7', spot1: '#d9f0ee', spot2: '#d2e9e8' },
  { id: 'adopcja', bg: '#f7f8f3', spot1: '#edf1df', spot2: '#e7ebd8' },
  { id: 'dojazd', bg: '#f3f5f7', spot1: '#e2e7ec', spot2: '#dbe2e8' },
  { id: 'kontakt', bg: '#f5f8f6', spot1: '#e7f4ee', spot2: '#dff2ee' },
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
    title: 'Doświadczenie',
    value: '14+ lat praktyki',
    caption: 'zespół lekarzy i techników weterynarii',
    tone: 'primary' as const,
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
