<template>


  <div class="about-grid">
    <div class="hero">
      <div class="hero-photo">
        <v-img cover height="100%" width="100%" class="image_cropped" :src="imageUrl">
          <template v-slot:placeholder>
            <div class="d-flex align-center justify-center fill-height">
              <v-progress-circular color="grey-lighten-4" indeterminate></v-progress-circular>
            </div>
          </template>
        </v-img>
      </div>

      <!-- <v-col cols="12" md="5" class="d-flex align-center justify-center">
        <p class="pa-2" style="font-size: 1.25rem; max-width: 700px; line-height: 2;">
          I am a Lead UX Engineer, Flutter Developer for Mobile and Web at GoldenM INC.
          <br>
          <br>
          I am a computer engineer graduated from the University Jose Antonio Páez.
          I am studying to learn AI to be a machine learning engineer.
          <br>
          <br>
          My dream Job is to Use Machine Learning and AI to build systems that help shape the future of the world and
          help
          deal with global warming.
        </p>
      </v-col> -->
      <div class="hero-info pa-1">
        <h1 class="font-weight-bold " style="text-align: end;">Luis Rogelio </h1>
        <p style="text-align: end;">
          Computer Engineer
          <br>
          Web & Mobile Development
          <br>
          Currently working at <a href="https://www.linkedin.com/company/golden-m-inc/" target="_blank">GoldenM</a>
        </p>
        <div class="d-flex justify-end mt-4">
          <v-btn size="x-large" style="width: 100%;" color="red"
            href="https://www.linkedin.com/in/luis-rogelio-reyes/" target="_blank"
            prepend-icon="mdi-linkedin">
            Hire Me!
          </v-btn>
        </div>
      </div>
    </div>

    <h1 class="courses-title">Courses and personal projects</h1>

    <course-card v-for="course in coursesAndProjects" :key="course.name" :logo-image="course.platformLogo"
      :course-logo="course.courseLogo" :link="course.link" :title="course.name" />
  </div>
</template>

<script lang="ts" setup>
import imageUrl from "@/assets/pictures/full_body_compressed.jpg";


import CourseCard from "@/components/CourseCard.vue";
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
  @media (min-width: 960px) {
    flex: 3;
    min-width: 0;
    align-self: flex-end;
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

.image_cropped {
  // border-radius: 20% 70% 30% 60%;
  clip-path: polygon(0% 100%, 0% 0%, 100% 0%, 30% 100%, 100% 100%);
}
</style>
