<template>

  <v-card ref="card" class="course-card pa-2 ma-2" :class="{ 'is-expanded': dialog }">
    <a :href="link" target="_blank" rel="noopener" class="certificate-link"
      :aria-haspopup="previewImage ? 'dialog' : undefined" @click.exact="openPreview">
      <div class="d-flex justify-space-between align-center h-100">
        <img :src="logoImage" class="logo-image" />
        <div class="d-flex align-center">
          <p class="title">{{ title }}</p>
        </div>
        <img :src="courseLogo" class="course-logo" />
      </div>
    </a>
  </v-card>

  <v-dialog
  
    v-if="previewImage" 
    v-model="dialog" 
    max-width="1200" 
    :transition="heroTransition"
    :aria-label="title"
    
    >
    <v-card style="border-radius: 25px;">
      <div class="d-flex align-center pa-2 pl-4">
        <p class="title preview-title">{{ title }}</p>
        <v-btn :href="link" target="_blank" rel="noopener" icon="mdi-open-in-new" variant="text" size="small"
          title="Open full page" aria-label="Open full page" />
        <v-btn icon="mdi-close" variant="text" size="small" title="Close" aria-label="Close" @click="dialog = false" />
      </div>
      <v-divider />
      <a :href="link" target="_blank" rel="noopener" class="d-block">
        <v-img :src="previewImage" :alt="title" :aspect-ratio="1200 / 630" max-height="80vh">
          <template #placeholder>
            <div class="d-flex align-center justify-center h-100">
              <v-progress-circular indeterminate />
            </div>
          </template>
          <template #error>
            <div class="d-flex align-center justify-center h-100">
              <p>The preview could not be loaded.</p>
              <v-btn :href="link" target="_blank" rel="noopener" icon="mdi-open-in-new" variant="text" size="large"
              title="Open full page" aria-label="Open full page" />
            </div>
          </template>
        </v-img>
      </a>
    </v-card>
  </v-dialog>

</template>

<script lang="ts" setup>
import { ref } from "vue";
import type { VCard } from "vuetify/components";

const props = defineProps<{
  logoImage: string,
  courseLogo: string,
  link: string,
  title: string,
  // When set, clicking the card shows this image in a dialog instead of opening the link.
  previewImage?: string,
}>()

const dialog = ref(false);
const card = ref<VCard>();

function openPreview(event: MouseEvent) {
  if (!props.previewImage) return;
  event.preventDefault();
  dialog.value = true;
}

// Hero animation: the dialog grows out of the card and shrinks back into it.
// It scales uniformly and clips the rest, so the content is never stretched.
function animateHero(el: Element, done: () => void, opening: boolean) {
  const from = (card.value?.$el as HTMLElement | undefined)?.getBoundingClientRect();
  const to = el.getBoundingClientRect();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let keyframes: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
  if (from && to.width && !reducedMotion) {
    const scale = from.width / to.width;
    const hidden = Math.max(0, to.height - from.height / scale);
    keyframes = [
      {
        transformOrigin: "0 0",
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})`,
        clipPath: `inset(0px 0px ${hidden}px 0px round ${25 / scale}px)`,
        opacity: 0,
      },
      { opacity: 1, offset: 0.25 },
      // The negative inset leaves room for the dialog's shadow.
      { transformOrigin: "0 0", transform: "none", clipPath: "inset(-32px -32px -32px -32px round 4px)", opacity: 1 },
    ];
  }

  const animation = el.animate(keyframes, {
    duration: reducedMotion ? 125 : opening ? 400 : 300,
    easing: "cubic-bezier(0.2, 0, 0, 1)",
    direction: opening ? "normal" : "reverse",
    fill: "both",
  });
  animation.onfinish = () => {
    done();
    animation.cancel();
  };
}

const heroTransition = {
  css: false,
  onEnter: (el: Element, done: () => void) => animateHero(el, done, true),
  onLeave: (el: Element, done: () => void) => animateHero(el, done, false),
};
</script>

<style scoped lang="scss">
.course-card {
  padding: 4px;
  border-radius: 25px;
  transition: all 0.3s;

  &:hover {
    transform: scale(1.05);
  }

  // The card "becomes" the dialog while it is open.
  &.is-expanded {
    opacity: 0;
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

.preview-title {
  flex: 1;
  min-width: 0;
}
</style>