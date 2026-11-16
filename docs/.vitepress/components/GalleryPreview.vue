<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const host = ref<HTMLElement | null>(null);
const stage = ref<HTMLElement | null>(null);
const scale = ref(1);
let observer: ResizeObserver | null = null;

const measure = (): void => {
  if (!host.value || !stage.value) return;
  const width = stage.value.scrollWidth;
  const height = stage.value.scrollHeight;
  if (!width || !height) return;
  scale.value = Math.min(
    1,
    host.value.clientWidth / width,
    host.value.clientHeight / height,
  );
};

const stageStyle = computed(() => ({
  transform: `translate(-50%, -50%) scale(${scale.value})`,
}));

onMounted(() => {
  measure();
  if (typeof ResizeObserver === 'undefined') return;
  observer = new ResizeObserver(measure);
  if (host.value) observer.observe(host.value);
  if (stage.value) observer.observe(stage.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div ref="host" class="gallery-preview">
    <div ref="stage" class="gallery-preview__stage" :style="stageStyle">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.gallery-preview {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.gallery-preview__stage {
  position: absolute;
  top: 50%;
  left: 50%;
  width: max-content;
  min-width: min(180px, 100%);
  max-width: none;
  pointer-events: none;
  transform-origin: center;
}
</style>
