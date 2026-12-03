<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UDropdown } from '@uilo/kit-dropdown';
import { onContentUpdated, useData, useRoute } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import { devicePreviewMessages } from './device-preview/i18n';

interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

const { lang } = useData();
const route = useRoute();
const messages = computed(() => devicePreviewMessages(lang.value));
const headings = ref<Heading[]>([]);
const activeId = ref('');
const open = ref(false);
let frameRequest = 0;

const updateActive = (): void => {
  let active = '';
  for (const heading of headings.value) {
    const element = document.getElementById(heading.id);
    if (!element) continue;
    if (element.getBoundingClientRect().top > 120) break;
    active = heading.id;
  }
  activeId.value = active;
};

const collect = (): void => {
  headings.value = [...document.querySelectorAll<HTMLElement>('.vp-doc h2[id], .vp-doc h3[id]')]
    .map((element) => ({
      id: element.id,
      text: (element.textContent ?? '').replace(/\u200b/g, '').trim(),
      level: element.tagName === 'H3' ? (3 as const) : (2 as const),
    }))
    .filter((heading) => heading.text);
  updateActive();
};

const onScroll = (): void => {
  cancelAnimationFrame(frameRequest);
  frameRequest = requestAnimationFrame(updateActive);
};

const selectHeading = (): void => {
  open.value = false;
};

watch(
  () => route.path,
  async () => {
    open.value = false;
    await nextTick();
    collect();
  },
);

onContentUpdated(collect);

onMounted(() => {
  collect();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  cancelAnimationFrame(frameRequest);
});
</script>

<template>
  <div class="responsive-outline">
    <UDropdown
      v-model:open="open"
      placement="bottom-end"
      :adaptive="false"
      :label="messages.outlineTitle"
      panel-id="responsive-outline-panel"
      panel-class="responsive-outline-menu"
    >
      <UButton
        class="responsive-outline__trigger"
        variant="secondary"
        size="sm"
        :aria-expanded="open"
        aria-haspopup="menu"
        aria-controls="responsive-outline-panel"
      >
        <span>{{ messages.outlineToggle }}</span>
        <template #icon-right>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </template>
      </UButton>
      <template #content>
        <div class="responsive-outline__content">
          <p class="responsive-outline__title">{{ messages.outlineTitle }}</p>
          <ul v-if="headings.length" class="responsive-outline__list">
            <li v-for="heading in headings" :key="heading.id">
              <a
                class="responsive-outline__link"
                :class="{
                  'responsive-outline__link--active': activeId === heading.id,
                  'responsive-outline__link--h3': heading.level === 3,
                }"
                :href="`#${heading.id}`"
                role="menuitem"
                :aria-current="activeId === heading.id ? 'location' : undefined"
                @click="selectHeading"
              >
                {{ heading.text }}
              </a>
            </li>
          </ul>
          <p v-else class="responsive-outline__empty">{{ messages.outlineEmpty }}</p>
        </div>
      </template>
    </UDropdown>
  </div>
</template>

<style scoped>
.responsive-outline {
  position: relative;
  height: 28px;
  margin-bottom: var(--uilo-space-2);
}

.responsive-outline :deep(.u-dropdown__trigger) {
  position: relative;
  width: 1px;
  height: 28px;
}

.responsive-outline__trigger {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  height: 28px;
  white-space: nowrap;
}

.responsive-outline__trigger svg {
  width: 14px;
  height: 14px;
  transition: transform var(--uilo-duration-fast) var(--uilo-ease-out);
}

.responsive-outline__trigger[aria-expanded='true'] svg {
  transform: rotate(180deg);
}

.responsive-outline__trigger path {
  fill: none;
  stroke: currentcolor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}

.responsive-outline__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.responsive-outline__title {
  margin: 0 0 var(--uilo-space-1);
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
}

.responsive-outline__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.responsive-outline__link {
  display: block;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
  text-decoration: none;
}

.responsive-outline__link:hover {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.responsive-outline__link--active {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.responsive-outline__link--h3 {
  padding-left: var(--uilo-space-4);
}

.responsive-outline__empty {
  margin: 0;
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
