import { createRouter, createWebHistory } from 'vue-router'
import AdoptionView from '@/views/AdoptionView.vue'
import CareerView from '@/views/CareerView.vue'
import HomeView from '@/views/HomeView.vue'
import ShopView from '@/views/ShopView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/sklep',
      name: 'shop',
      component: ShopView,
    },
    {
      path: '/kariera',
      name: 'career',
      component: CareerView,
    },
    {
      path: '/adopcja',
      name: 'adoption',
      component: AdoptionView,
    },
  ],
})

export default router
