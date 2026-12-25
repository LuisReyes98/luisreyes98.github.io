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
        title: 'Resume',
        to: '/resume',
      },
    ],
    appBarColorByRoute: {
      'Projects': '#042B59',
      'About': '#FFFFFF',
    },
    coursesAndProjects: coursesList(),
  }),
})
