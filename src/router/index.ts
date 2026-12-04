import { defineComponent, h } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

const HomeRouteView = defineComponent({
  name: 'HomeRouteView',
  render: () => h('div'),
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeRouteView,
    },
    {
      path: '/kegiatan/semua',
      name: 'activity-list',
      component: () => import('../pages/ActivitiesPage.vue'),
    },
    {
      path: '/kegiatan/:slug',
      name: 'activity-detail',
      component: () => import('../pages/ActivityDetailPage.vue'),
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }

    return { top: 0 }
  },
})

export default router
