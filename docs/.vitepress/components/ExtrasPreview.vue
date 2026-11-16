<script setup lang="ts">
defineProps<{ slug: string }>();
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

    <div v-else-if="slug === 'kit-use-id'" class="xp-id">
      <div class="xp-id-row">
        <span class="xp-label">label</span>
        <span class="xp-dash" />
        <span class="xp-id-chip">#id</span>
      </div>
      <div class="xp-input"><span>input</span></div>
    </div>

    <span v-else class="xp-initial">{{ slug.slice(0, 1).toUpperCase() }}</span>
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
  background: var(--uilo-color-blue-500);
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
</style>
