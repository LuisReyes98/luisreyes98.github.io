<template>

  <v-card class="course-card pa-2 ma-2">
    <a :href="link" target="_blank" class="certificate-link">
      <div class="d-flex justify-space-between align-center h-100">
        <img :src="logoImage" class="logo-image" />
        <div class="d-flex align-center">
          <p class="title">{{ title }}</p>
        </div>
        <img :src="courseLogo" class="course-logo" />
      </div>
    </a>
  </v-card>

</template>

<script lang="ts" setup>
defineProps<{
  logoImage: string,
  courseLogo: string,
  link: string,
  title: string,
}>()
</script>

<style scoped lang="scss">
.course-card {
  padding: 4px;
  border-radius: 25px;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
  }
}
.title{
  font-size: 1rem;
  text-align: left;
}
.logo-image {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  margin-right: 10px;
}

a {
  text-decoration: none;
  color: inherit;

  &:hover,
  &:focus,
  &:active {
    text-decoration: none;
    color: inherit;
  }
}


.course-logo {
  width: 40px;
  height: 40px;
  margin-left: 5px;
}
</style>