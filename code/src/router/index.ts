// Composables
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import type { RouteLocationNormalized, RouteRecordRaw } from 'vue-router'

// Static page served from the site root, outside of the Vue app
const RESUME_URL = '/resume/resume.html'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/main/Layout.vue'),
    children: [
      // redirect from empty path to /work
      {
        path: '',
        redirect: 'about',
      },
      {
        path: 'about',
        name: 'About',
        component: () => import(/* webpackChunkName: "about" */ '@/views/About.vue'),
      },
      {
        path: 'projects',
        name: 'Projects',
        component: () => import(/* webpackChunkName: "work" */ '@/views/Work.vue'),
      }
    ],
    redirect: '/about'
  },
  {
    path: '/resume',
    name: 'Resume',
    // Never rendered: the guard leaves the app with a full page load
    component: { render: () => null },
    beforeEnter: (_to: RouteLocationNormalized, from: RouteLocationNormalized) => {
      // On direct visits replace the entry, so "back" doesn't land on /resume again
      if (from === START_LOCATION) window.location.replace(RESUME_URL)
      else window.location.assign(RESUME_URL)
      return false
    },
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
