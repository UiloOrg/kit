<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ slug: string }>();

const PREVIEW: Record<string, string[]> = {
  avatar: ['avatar', 'bar'],
  badge: ['pill', 'dot'],
  button: ['btn', 'btn-ghost'],
  'button-group': ['btn', 'btn', 'btn'],
  icon: ['icon'],
  link: ['link'],
  input: ['input'],
  'input-number': ['input', 'minus', 'plus'],
  select: ['select'],
  textarea: ['textarea'],
  checkbox: ['checkbox', 'bar'],
  radio: ['radio', 'bar'],
  'radio-group': ['radio', 'radio', 'radio'],
  switch: ['switch'],
  slider: ['slider'],
  label: ['tag'],
  'form-field': ['line', 'input'],
  form: ['input', 'bar', 'btn'],
  upload: ['upload'],
  alert: ['alert'],
  toast: ['toast'],
  empty: ['empty'],
  'error-state': ['error'],
  'async-content': ['skeleton', 'content'],
  skeleton: ['skeleton'],
  spinner: ['spinner'],
  progress: ['progress'],
  countdown: ['countdown'],
  'loading-block': ['spinner', 'bar'],
  'loading-overlay': ['spinner', 'bar'],
  dialog: ['dialog'],
  drawer: ['drawer'],
  popup: ['popup'],
  popover: ['popover'],
  tooltip: ['tooltip'],
  dropdown: ['btn-ghost', 'menu'],
  menu: ['menu'],
  tabs: ['tabs'],
  steps: ['steps'],
  breadcrumb: ['crumb', 'sep', 'crumb'],
  pagination: ['page', 'page', 'page'],
  toolbar: ['toolbar'],
  sticky: ['sticky'],
  card: ['card'],
  carousel: ['carousel'],
  image: ['image'],
  'image-viewer': ['image', 'zoom'],
  table: ['table'],
  grid: ['grid'],
  stack: ['stack'],
  divider: ['divider'],
  tree: ['tree'],
  list: ['list'],
};

const LABEL: Record<string, string> = {
  countdown: '00:59',
  page: '1',
  crumb: 'apps',
  sep: '/',
  link: '链接',
  toast: '已保存',
  empty: '空',
  error: '!',
  tree: '├─ 节点',
  minus: '−',
  plus: '+',
};

const els = computed(() => PREVIEW[props.slug] ?? ['card', 'bar']);
</script>

<template>
  <div class="xp">
    <div v-if="slug === 'kit-tokens'" class="xp-tokens">
      <div class="xp-palette">
        <span class="xp-swatch xp-swatch--blue" />
        <span class="xp-swatch xp-swatch--green" />
        <span class="xp-swatch xp-swatch--amber" />
        <span class="xp-swatch xp-swatch--red" />
        <span class="xp-swatch xp-swatch--n300" />
        <span class="xp-swatch xp-swatch--n500" />
        <span class="xp-swatch xp-swatch--n700" />
        <span class="xp-swatch xp-swatch--n900" />
      </div>
      <div class="xp-token-row">
        <span class="xp-radius" />
        <span class="xp-shadow" />
        <span class="xp-spacing"><i /><i /><i /></span>
      </div>
    </div>

    <div v-else-if="slug === 'kit-config'" class="xp-config">
      <div class="xp-buttons">
        <span class="xp-btn xp-btn--sm">Aa</span>
        <span class="xp-btn xp-btn--md">Aa</span>
      </div>
      <div class="xp-chips">
        <span class="xp-chip is-active">中</span>
        <span class="xp-chip">EN</span>
      </div>
    </div>

    <div v-else-if="slug === 'kit-style'" class="xp-style">
      <div class="xp-style-page">
        <span class="xp-style-heading" />
        <span class="xp-style-text" />
        <span class="xp-style-text xp-style-text--short" />
        <div class="xp-style-controls">
          <span class="xp-style-button" />
          <span class="xp-style-field" />
        </div>
      </div>
      <span class="xp-style-scroll"><i /></span>
    </div>

    <div v-else-if="slug === 'kit-overlay'" class="xp-overlay">
      <span class="xp-anchor"><i /><i /><i /></span>
      <span class="xp-connector" />
      <div class="xp-float"><i /><i /><i /></div>
    </div>

    <div v-else-if="slug === 'kit-use-controllable-state'" class="xp-state">
      <div class="xp-input"><span>v-model</span><i class="xp-caret" /></div>
      <div class="xp-chips">
        <span class="xp-chip is-active">v-model</span>
        <span class="xp-chip">local</span>
      </div>
    </div>

    <div v-else-if="slug === 'kit-use-async-action'" class="xp-async">
      <div class="xp-async-row">
        <span class="xp-async-chip is-active">idle</span>
        <span class="xp-async-arrow">→</span>
        <span class="xp-async-chip is-loading">loading</span>
        <span class="xp-async-arrow">→</span>
        <span class="xp-async-chip is-done">done</span>
      </div>
      <span class="xp-async-bar"><i /></span>
    </div>

    <div v-else-if="slug === 'kit-use-id'" class="xp-id">
      <div class="xp-id-row">
        <span class="xp-label">label</span>
        <span class="xp-dash" />
        <span class="xp-id-chip">#id</span>
      </div>
      <div class="xp-input"><span>input</span></div>
    </div>

    <div v-else-if="slug === 'kit-clipboard'" class="xp-clip">
      <div class="xp-clip-card"><i /><i /></div>
      <span class="xp-chip is-active">已复制</span>
    </div>

    <div v-else-if="slug === 'kit-canvas'" class="xp-canvas">
      <span class="xp-canvas-frame">
        <i class="xp-canvas-sun" />
        <i class="xp-canvas-wave" />
      </span>
    </div>

    <div v-else-if="slug === 'kit-script'" class="xp-script">
      <span class="xp-script-tag">&lt;/&gt;</span>
      <span class="xp-script-bar"><i /></span>
    </div>

    <div v-else-if="slug === 'kit-env'" class="xp-chips">
      <span class="xp-chip is-active">Electron</span>
      <span class="xp-chip">macOS</span>
    </div>

    <div v-else-if="slug === 'kit-navigation'" class="xp-path">
      <span class="xp-path-crumb">apps</span>
      <span class="xp-path-sep">/</span>
      <span class="xp-path-crumb is-active">123</span>
      <span class="xp-path-arrow">→</span>
    </div>

    <div v-else-if="slug === 'kit-i18n'" class="xp-chips">
      <span class="xp-chip is-active">中文</span>
      <span class="xp-chip">EN</span>
    </div>

    <div v-else class="xp-prev">
      <span
        v-for="(el, index) in els"
        :key="`${el}-${index}`"
        class="xp-p"
        :class="`xp-p--${el}`"
        >{{ LABEL[el] ?? '' }}</span
      >
    </div>
  </div>
</template>

<style scoped>
.xp {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.xp-palette {
  display: grid;
  grid-template-columns: repeat(4, 20px);
  gap: 6px;
}

.xp-swatch {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 6%);
}

.xp-swatch--blue {
  background: var(--uilo-color-brand-500);
}

.xp-swatch--green {
  background: var(--uilo-color-green-500);
}

.xp-swatch--amber {
  background: var(--uilo-color-amber-500);
}

.xp-swatch--red {
  background: var(--uilo-color-red-500);
}

.xp-swatch--n300 {
  background: var(--uilo-color-neutral-300);
}

.xp-swatch--n500 {
  background: var(--uilo-color-neutral-500);
}

.xp-swatch--n700 {
  background: var(--uilo-color-neutral-700);
}

.xp-swatch--n900 {
  background: var(--uilo-color-neutral-900);
}

.xp-tokens {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.xp-token-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.xp-radius {
  width: 34px;
  height: 22px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: 10px 4px;
  background: var(--uilo-color-bg-surface);
}

.xp-shadow {
  width: 34px;
  height: 22px;
  border-radius: 6px;
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.xp-spacing {
  display: flex;
  align-items: center;
  gap: 4px;
}

.xp-spacing i {
  width: 4px;
  height: 16px;
  border-radius: 2px;
  background: var(--uilo-color-border-strong);
}

.xp-config,
.xp-state,
.xp-id {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.xp-style {
  display: flex;
  align-items: center;
  gap: 6px;
}

.xp-style-page {
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 128px;
  height: 88px;
  padding: 12px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.xp-style-heading {
  width: 54px;
  height: 7px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-text-secondary);
}

.xp-style-text {
  width: 100%;
  height: 4px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-subtle);
}

.xp-style-text--short {
  width: 62%;
}

.xp-style-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
}

.xp-style-button {
  width: 34px;
  height: 14px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-action-primary);
}

.xp-style-field {
  flex: 1;
  height: 14px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-canvas);
}

.xp-style-scroll {
  position: relative;
  width: 4px;
  height: 88px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.xp-style-scroll i {
  position: absolute;
  top: 4px;
  left: 0;
  width: 100%;
  height: 36%;
  border-radius: inherit;
  background: var(--uilo-color-border-strong);
}

.xp-buttons {
  display: flex;
  align-items: center;
  gap: 8px;
}

.xp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-white);
  font-size: 11px;
  font-weight: 600;
}

.xp-btn--sm {
  height: 24px;
  padding: 0 10px;
}

.xp-btn--md {
  height: 32px;
  padding: 0 16px;
}

.xp-chips {
  display: flex;
  gap: 6px;
}

.xp-chip {
  padding: 2px 8px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-muted);
  font-size: 10px;
  line-height: 1.6;
}

.xp-chip.is-active {
  border-color: var(--uilo-color-action-primary);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 10%, transparent);
  color: var(--uilo-color-action-primary);
}

.xp-overlay {
  position: relative;
  width: 150px;
  height: 96px;
}

.xp-anchor {
  position: absolute;
  top: 30px;
  left: 10px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 7px 9px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.xp-anchor i,
.xp-float i {
  display: block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--uilo-color-text-muted);
}

.xp-float i + i,
.xp-anchor i + i {
  margin-left: 0;
}

.xp-connector {
  position: absolute;
  top: 39px;
  left: 58px;
  width: 22px;
  border-top: 1px dashed var(--uilo-color-border-strong);
}

.xp-float {
  position: absolute;
  top: 8px;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 72px;
  padding: 9px 10px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.xp-float i {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: var(--uilo-color-border-subtle);
}

.xp-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 140px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: 10px;
}

.xp-caret {
  width: 2px;
  height: 12px;
  background: var(--uilo-color-action-primary);
}

.xp-id-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.xp-label {
  padding: 3px 8px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: 10px;
}

.xp-dash {
  width: 24px;
  border-top: 1px dashed var(--uilo-color-border-strong);
}

.xp-id-chip {
  padding: 2px 6px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-action-primary);
  font-family: var(--uilo-font-mono);
  font-size: 10px;
}

.xp-initial {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-size: 15px;
  font-weight: 600;
}

.xp-clip,
.xp-canvas,
.xp-script,
.xp-path {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.xp-clip-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 86px;
  padding: 10px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.xp-clip-card i {
  height: 4px;
  border-radius: 2px;
  background: var(--uilo-color-border-subtle);
}

.xp-clip-card i:last-child {
  width: 60%;
}

.xp-canvas-frame {
  position: relative;
  display: block;
  width: 92px;
  height: 62px;
  overflow: hidden;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: linear-gradient(160deg, var(--uilo-color-brand-100), var(--uilo-color-bg-surface));
}

.xp-canvas-sun {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--uilo-color-brand-500);
}

.xp-canvas-wave {
  position: absolute;
  bottom: 10px;
  left: 10px;
  width: 54px;
  height: 20px;
  border-bottom: 2px solid var(--uilo-color-brand-600);
  border-radius: 0 0 40% 0;
  background: color-mix(in oklch, var(--uilo-color-brand-500) 18%, transparent);
}

.xp-script-tag {
  font-family: var(--uilo-font-mono);
  font-size: 16px;
  font-weight: 600;
  color: var(--uilo-color-brand-600);
}

.xp-script-bar {
  width: 96px;
  height: 6px;
  overflow: hidden;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.xp-script-bar i {
  display: block;
  width: 62%;
  height: 100%;
  border-radius: inherit;
  background: var(--uilo-color-brand-500);
}

.xp-path {
  flex-direction: row;
  gap: 4px;
  font-family: var(--uilo-font-mono);
  font-size: 10px;
}

.xp-path-crumb {
  padding: 3px 6px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
}

.xp-path-crumb.is-active {
  border-color: var(--uilo-color-brand-500);
  background: color-mix(in oklch, var(--uilo-color-brand-500) 12%, transparent);
  color: var(--uilo-color-brand-600);
}

.xp-path-sep,
.xp-path-arrow {
  color: var(--uilo-color-text-muted);
}

.xp-async {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.xp-async-row {
  display: flex;
  align-items: center;
  gap: 5px;
}

.xp-async-chip {
  padding: 2px 7px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: 9px;
}

.xp-async-chip.is-active {
  border-color: var(--uilo-color-brand-500);
  background: color-mix(in oklch, var(--uilo-color-brand-500) 12%, transparent);
  color: var(--uilo-color-brand-600);
}

.xp-async-chip.is-loading {
  border-color: var(--uilo-color-amber-500);
  color: var(--uilo-color-amber-700);
}

.xp-async-chip.is-done {
  border-color: var(--uilo-color-green-500);
  color: var(--uilo-color-green-700);
}

.xp-async-arrow {
  color: var(--uilo-color-text-muted);
  font-size: 9px;
}

.xp-async-bar {
  width: 108px;
  height: 5px;
  overflow: hidden;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.xp-async-bar i {
  display: block;
  width: 44%;
  height: 100%;
  border-radius: inherit;
  background: var(--uilo-color-brand-500);
}

.xp-prev {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 100%;
  font-family: var(--uilo-font-sans);
}

.xp-p {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  color: var(--uilo-color-text-muted);
  font-size: 9px;
  white-space: nowrap;
}

.xp-p--avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(140deg, var(--uilo-color-brand-400), var(--uilo-color-brand-700));
}

.xp-p--bar {
  width: 40px;
  height: 6px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-subtle);
}

.xp-p--line {
  width: 64px;
  height: 4px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-default);
}

.xp-p--pill {
  width: 42px;
  height: 18px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-brand-100);
}

.xp-p--dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--uilo-color-brand-600);
}

.xp-p--btn {
  width: 46px;
  height: 24px;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-brand-600);
}

.xp-p--btn-ghost {
  width: 46px;
  height: 24px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.xp-p--icon {
  width: 28px;
  height: 28px;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-brand-100);
  box-shadow: inset 0 0 0 2px var(--uilo-color-brand-500);
}

.xp-p--link {
  color: var(--uilo-color-brand-600);
  text-decoration: underline;
}

.xp-p--arrow {
  color: var(--uilo-color-brand-600);
}

.xp-p--input {
  width: 92px;
  height: 26px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.xp-p--select {
  position: relative;
  width: 92px;
  height: 26px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.xp-p--select::after {
  position: absolute;
  right: 9px;
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--uilo-color-text-muted);
  border-bottom: 1.5px solid var(--uilo-color-text-muted);
  content: '';
  transform: translateY(-1px) rotate(45deg);
}

.xp-p--textarea {
  width: 96px;
  height: 40px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
}

.xp-p--checkbox {
  width: 15px;
  height: 15px;
  border: 1px solid var(--uilo-color-brand-600);
  border-radius: var(--uilo-radius-xs);
  background: var(--uilo-color-brand-600);
  color: transparent;
}

.xp-p--checkbox::after {
  width: 6px;
  height: 3px;
  border-left: 1.5px solid var(--uilo-color-white);
  border-bottom: 1.5px solid var(--uilo-color-white);
  content: '';
  transform: translateY(-1px) rotate(-45deg);
}

.xp-p--radio {
  width: 15px;
  height: 15px;
  border: 4px solid var(--uilo-color-brand-600);
  border-radius: 50%;
  background: var(--uilo-color-bg-surface);
}

.xp-p--switch {
  width: 32px;
  height: 18px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-brand-600);
}

.xp-p--switch::after {
  display: block;
  width: 14px;
  height: 14px;
  margin-left: 16px;
  border-radius: 50%;
  background: var(--uilo-color-white);
  content: '';
}

.xp-p--slider {
  width: 82px;
  height: 4px;
  border-radius: var(--uilo-radius-full);
  background: linear-gradient(
    90deg,
    var(--uilo-color-brand-600) 55%,
    var(--uilo-color-border-default) 55%
  );
}

.xp-p--slider::after {
  display: block;
  width: 12px;
  height: 12px;
  margin-top: -4px;
  margin-left: 40px;
  border: 2px solid var(--uilo-color-brand-600);
  border-radius: 50%;
  background: var(--uilo-color-bg-surface);
  content: '';
}

.xp-p--tag {
  padding: 2px 8px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-brand-100);
  color: var(--uilo-color-brand-700);
}

.xp-p--upload {
  width: 78px;
  height: 40px;
  border: 1px dashed var(--uilo-color-border-strong);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-brand-600);
}

.xp-p--upload::after {
  content: '↑';
}

.xp-p--alert {
  width: 96px;
  height: 26px;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-brand-100);
  box-shadow: inset 2px 0 0 var(--uilo-color-brand-600);
}

.xp-p--toast {
  padding: 3px 10px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-neutral-900);
  color: var(--uilo-color-white);
}

.xp-p--empty {
  width: 34px;
  height: 34px;
  border: 1px dashed var(--uilo-color-border-strong);
  border-radius: 50%;
  color: var(--uilo-color-text-muted);
}

.xp-p--error {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger);
  font-size: 13px;
  font-weight: 700;
}

.xp-p--skeleton {
  width: 84px;
  height: 8px;
  border-radius: var(--uilo-radius-full);
  background: linear-gradient(
    90deg,
    var(--uilo-color-bg-subtle),
    var(--uilo-color-border-subtle),
    var(--uilo-color-bg-subtle)
  );
}

.xp-p--content {
  width: 54px;
  height: 8px;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-subtle);
}

.xp-p--spinner {
  width: 20px;
  height: 20px;
  border: 2px solid var(--uilo-color-border-default);
  border-top-color: var(--uilo-color-brand-600);
  border-radius: 50%;
}

.xp-p--progress {
  width: 86px;
  height: 6px;
  border-radius: var(--uilo-radius-full);
  background: linear-gradient(
    90deg,
    var(--uilo-color-brand-600) 62%,
    var(--uilo-color-bg-subtle) 62%
  );
}

.xp-p--countdown {
  font-family: var(--uilo-font-mono);
  font-size: 15px;
  color: var(--uilo-color-brand-600);
}

.xp-p--overlay {
  position: absolute;
  inset: 0;
  background: var(--uilo-color-bg-overlay);
}

.xp-p--dialog {
  width: 78px;
  height: 52px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-raised);
  box-shadow: var(--uilo-shadow-md);
}

.xp-p--drawer {
  width: 46px;
  height: 70px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md) 0 0 var(--uilo-radius-md);
  background: var(--uilo-color-bg-raised);
  box-shadow: var(--uilo-shadow-md);
}

.xp-p--popup {
  width: 48px;
  height: 40px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-raised);
  box-shadow: var(--uilo-shadow-sm);
}

.xp-p--popover {
  width: 56px;
  height: 30px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-raised);
  box-shadow: var(--uilo-shadow-md);
}

.xp-p--tooltip {
  padding: 3px 8px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-neutral-900);
  color: var(--uilo-color-white);
}

.xp-p--sheet {
  width: 84px;
  height: 30px;
  border-radius: var(--uilo-radius-lg) var(--uilo-radius-lg) 0 0;
  background: var(--uilo-color-bg-raised);
  box-shadow: 0 -2px 8px oklch(0 0 0 / 12%);
}

.xp-p--menu {
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 44px;
  padding: 5px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-raised);
}

.xp-p--menu::before,
.xp-p--menu::after {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: var(--uilo-color-border-subtle);
  content: '';
}

.xp-p--menu::before {
  background: var(--uilo-color-brand-100);
}

.xp-p--tabs {
  width: 92px;
  height: 26px;
  border-bottom: 2px solid var(--uilo-color-border-default);
  background: linear-gradient(90deg, var(--uilo-color-brand-600) 26px, transparent 26px);
}

.xp-p--steps {
  width: 84px;
  height: 10px;
  background:
    radial-gradient(circle 5px at 6px 5px, var(--uilo-color-brand-600) 98%, transparent),
    radial-gradient(circle 5px at 42px 5px, var(--uilo-color-brand-500) 98%, transparent),
    radial-gradient(circle 5px at 78px 5px, var(--uilo-color-border-strong) 98%, transparent),
    linear-gradient(
      90deg,
      transparent 11px,
      var(--uilo-color-border-default) 11px,
      var(--uilo-color-border-default) 37px,
      transparent 37px
    );
}

.xp-p--crumb {
  padding: 2px 6px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
}

.xp-p--page {
  width: 18px;
  height: 18px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
}

.xp-p--page:first-child {
  border-color: var(--uilo-color-brand-600);
  background: var(--uilo-color-brand-600);
  color: var(--uilo-color-white);
}

.xp-p--sidebar {
  width: 28px;
  height: 54px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  box-shadow: inset 0 0 0 1px var(--uilo-color-border-subtle);
}

.xp-p--toolbar {
  width: 84px;
  height: 22px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background:
    repeating-linear-gradient(90deg, var(--uilo-color-border-strong) 0 6px, transparent 6px 16px)
      6px 8px / 60px 6px no-repeat,
    var(--uilo-color-bg-surface);
}

.xp-p--sticky {
  width: 88px;
  height: 16px;
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-brand-100);
  box-shadow: 0 2px 0 var(--uilo-color-brand-500);
}

.xp-p--card {
  width: 56px;
  height: 42px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.xp-p--carousel {
  width: 78px;
  height: 44px;
  border-radius: var(--uilo-radius-md);
  background: linear-gradient(
    90deg,
    var(--uilo-color-bg-subtle) 30%,
    var(--uilo-color-brand-100) 30% 70%,
    var(--uilo-color-bg-subtle) 70%
  );
  box-shadow: inset 0 0 0 1px var(--uilo-color-border-subtle);
}

.xp-p--image {
  width: 64px;
  height: 44px;
  border-radius: var(--uilo-radius-md);
  background: linear-gradient(160deg, var(--uilo-color-brand-100), var(--uilo-color-bg-subtle));
  box-shadow: inset 0 0 0 1px var(--uilo-color-border-subtle);
}

.xp-p--zoom {
  width: 20px;
  height: 20px;
  border: 2px solid var(--uilo-color-brand-600);
  border-radius: 50%;
}

.xp-p--zoom::after {
  display: block;
  width: 7px;
  height: 2px;
  margin: 12px 0 0 13px;
  background: var(--uilo-color-brand-600);
  content: '';
  transform: rotate(45deg);
}

.xp-p--table {
  width: 88px;
  height: 42px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-sm);
  background:
    linear-gradient(var(--uilo-color-bg-subtle) 0 12px, transparent 12px),
    repeating-linear-gradient(0deg, transparent 0 13px, var(--uilo-color-border-subtle) 13px 14px),
    repeating-linear-gradient(90deg, transparent 0 29px, var(--uilo-color-border-subtle) 29px 30px),
    var(--uilo-color-bg-surface);
}

.xp-p--grid {
  width: 40px;
  height: 40px;
  border-radius: var(--uilo-radius-sm);
  background:
    repeating-linear-gradient(0deg, transparent 0 12px, var(--uilo-color-bg-surface) 12px 14px),
    repeating-linear-gradient(90deg, transparent 0 12px, var(--uilo-color-bg-surface) 12px 14px),
    var(--uilo-color-brand-100);
}

.xp-p--stack {
  width: 44px;
  height: 34px;
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  box-shadow:
    4px -4px 0 var(--uilo-color-bg-subtle),
    8px -8px 0 var(--uilo-color-bg-canvas);
}

.xp-p--divider {
  width: 88px;
  height: 1px;
  background: var(--uilo-color-border-default);
}

.xp-p--tree {
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: 8px;
}

.xp-p--list {
  width: 84px;
  height: 38px;
  border-radius: var(--uilo-radius-sm);
  background: linear-gradient(
      var(--uilo-color-border-subtle) 0 6px,
      transparent 6px 16px,
      var(--uilo-color-border-subtle) 16px 22px,
      transparent 22px 32px,
      var(--uilo-color-border-subtle) 32px 38px
    )
    6px 0 / 84px 38px no-repeat;
}
</style>
