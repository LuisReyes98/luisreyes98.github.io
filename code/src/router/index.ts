// Composables
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import type { RouteLocationNormalized, RouteRecordRaw } from 'vue-router'

// Static pages served from the site root, outside of the Vue app
const RESUME_ES_URL = '/resume/resume.html'
const RESUME_EN_URL = '/resume/resume.en.html'

/**
 * Builds a route guard that leaves the app for a static page.
 *
 * @param url - Address of the static page to load.
 * @returns A `beforeEnter` guard that loads `url` and cancels the in-app navigation.
 */
const redirectToStaticPage = (url: string) =>
  (_to: RouteLocationNormalized, from: RouteLocationNormalized) => {
    // On direct visits replace the entry, so "back" doesn't land on this route again
    if (from === START_LOCATION) window.location.replace(url)
    else window.location.assign(url)
    return false
  }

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
    path: '/resume_es',
    name: 'CV ES',
    // Never rendered: the guard leaves the app with a full page load
    component: { render: () => null },
    beforeEnter: redirectToStaticPage(RESUME_ES_URL),
  },
  {
    path: '/resume_en',
    name: 'CV EN',
    // Never rendered: the guard leaves the app with a full page load
    component: { render: () => null },
    beforeEnter: redirectToStaticPage(RESUME_EN_URL),
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

export default router
