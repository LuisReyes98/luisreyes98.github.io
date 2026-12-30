<template>


  <div class="about-grid">
    <div class="hero">
      <div class="hero-photo">
        <portrait-hover :base-url="portraitUrl" :hover-url="portraitSmileUrl" alt="Portrait of Luis Rogelio" />
      </div>

      
      <div class="hero-info pa-1">
        <div class="d-flex justify-end mt-4">
          <v-btn size="x-large" style="width: 100%;" color="red"
            href="https://www.linkedin.com/in/luis-rogelio-reyes/" target="_blank"
            prepend-icon="mdi-linkedin">
            Hire Me!
          </v-btn>
        </div>
        <p class="hero-info-content">
          Computer Engineer
          <br>
          Full Stack Developer
          <br>
          Web & Mobile Development
          <br>
        </p>
      </div>
    </div>

    <h1 class="courses-title">Courses and personal projects</h1>

    <course-card v-for="course in coursesAndProjects" :key="course.name" :logo-image="course.platformLogo"
      :course-logo="course.courseLogo" :link="course.link" :title="course.name"
      :preview-image="course.previewImage" />
  </div>
</template>

<script lang="ts" setup>
import portraitUrl from "@/assets/pictures/perfil-2.webp";
import portraitSmileUrl from "@/assets/pictures/perfil-3.webp";

import CourseCard from "@/components/CourseCard.vue";
import PortraitHover from "@/components/PortraitHover.vue";
import { computed } from "vue";

import { useAppStore } from '@/store/app';
const appStore = useAppStore()

const coursesAndProjects = computed(() => {
  return appStore.coursesAndProjects
})

</script>

<style lang="scss" scoped>
// The hero takes the top-left corner; the cards auto-flow into the free cells
// on its right and then fill the whole rows below it.
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding-bottom: 16px;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 960px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: minmax(88px, auto);
  }
}

.hero {
  grid-column: 1 / -1;
  

  @media (min-width: 960px) {
    grid-column: 1 / span 2;
    grid-row: 1 / span 8;
    display: flex;
    padding-right: 16px;
  }
}

.hero-photo {
  height: 70vh;

  @media (min-width: 960px) {
    flex: 4;
    min-width: 0;
    height: auto;
  }
}

.hero-info {
  margin-top: 64px;
  @media (min-width: 960px) {
    flex: 3;
    min-width: 0;
    align-self: flex-start;
  }

  .hero-info-content{
    text-align: start;
    font-size: 1.25em;
  }
}

.courses-title {
  grid-column: 1 / -1;
  align-self: center;
  margin: 8px 16px;

  @media (min-width: 960px) {
    grid-column: 3 / -1;
    grid-row: 1;
  }
}
</style>
