<template>
  <div class="portrait" @pointerenter="onHover($event, true)" @pointerleave="onHover($event, false)"
    @pointerup="onTap">
    <img class="layer" :src="baseUrl" :alt="alt">
    <img class="layer hover-layer" :class="{ active }" :src="hoverUrl" alt="" aria-hidden="true">
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";

defineProps<{
  baseUrl: string
  hoverUrl: string
  alt: string
}>()

const active = ref(false)

function onHover(event: PointerEvent, value: boolean) {
  if (event.pointerType !== "touch") active.value = value
}

// There is no hover on touch screens: a tap toggles the photo instead
function onTap(event: PointerEvent) {
  if (event.pointerType === "touch") active.value = !active.value
}
</script>

<style lang="scss" scoped>
.portrait {
  position: relative;
  width: 95%;
  height: 95%;
  border-radius: 24px;
  margin: 10px;
  overflow: hidden;
}

.layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 45% 30%;
}

.hover-layer {
  opacity: 0;
  transition: opacity .7s ease;

  &.active {
    opacity: 1;
  }
}
</style>
