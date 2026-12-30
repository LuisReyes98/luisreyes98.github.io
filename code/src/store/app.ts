// Utilities
import { defineStore } from 'pinia'

import { coursesList } from '@/utils/static_information'

interface MyAppStore {
  routes: { title: string; to: string }[]
  appBarColorByRoute: { [key: string]: string },
  coursesAndProjects: any[],
}

export const useAppStore = defineStore('app', {
  state: (): MyAppStore => ({
    //
    routes: [
      {
        title: 'My Projects',
        to: '/projects',
      },
      {
        title: 'About Me',
        to: '/about',
      },
      {
        title: 'CV ES',
        to: '/resume_es',
      },
      {
        title: 'CV EN',
        to: '/resume_en',
      },
    ],
    appBarColorByRoute: {
      'Projects': '#042B59',
      'About': '#FFFFFF',
    },
    coursesAndProjects: coursesList(),
  }),
})
