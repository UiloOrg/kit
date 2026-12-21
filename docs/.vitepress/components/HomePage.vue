<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import HomeCta from './home/HomeCta.vue';
import HomeFeatures from './home/HomeFeatures.vue';
import HomeHero from './home/HomeHero.vue';
import HomeQuickStart from './home/HomeQuickStart.vue';
import HomeShowcase from './home/HomeShowcase.vue';
import HomeSkill from './home/HomeSkill.vue';
import HomeStats from './home/HomeStats.vue';
import { getKitHomeStats, kitVersion } from './home/kit-meta';
import { homeCopy } from './home-copy';

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const copy = computed(() => (isEn.value ? homeCopy.en : homeCopy.zh));
const version = kitVersion;
const stats = computed(() => getKitHomeStats(isEn.value ? 'en-US' : 'zh-CN'));
</script>

<template>
  <div class="home">
    <HomeHero :copy="copy" :version="version" />
    <HomeStats :labels="copy.stats" :values="stats" />
    <HomeFeatures :title="copy.featuresTitle" :body="copy.featuresBody" :features="copy.features" />
    <HomeShowcase :copy="copy.showcase" />
    <HomeQuickStart :copy="copy.quick" />
    <HomeSkill :copy="copy.skill" />
    <HomeCta :copy="copy.cta" :primary="copy.primary" :secondary="copy.secondary" />
  </div>
</template>

<style scoped>
.home {
  position: relative;
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 var(--uilo-space-6) var(--uilo-space-16);
}

.home::before {
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  left: 0;
  height: 420px;
  background: radial-gradient(
    60% 60% at 50% 0%,
    color-mix(in oklch, var(--uilo-color-action-primary) 8%, transparent),
    transparent 70%
  );
  content: '';
  pointer-events: none;
}

@media (max-width: 640px) {
  .home {
    padding: 0 var(--uilo-space-4) var(--uilo-space-12);
  }
}
</style>
