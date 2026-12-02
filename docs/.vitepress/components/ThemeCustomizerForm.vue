<script setup lang="ts">
import { UAlert } from '@uilo/kit-alert';
import { UButton } from '@uilo/kit-button';
import { UCollapse, UCollapseItem } from '@uilo/kit-collapse';
import { UColorPicker } from '@uilo/kit-color-picker';
import { UInput } from '@uilo/kit-input';
import { UInputNumber } from '@uilo/kit-input-number';
import { UPopconfirm } from '@uilo/kit-popconfirm';
import { USelect } from '@uilo/kit-select';
import { useData } from 'vitepress';
import { computed, ref, watch } from 'vue';

import { themeMessages } from './theme-customizer/i18n';
import {
  applyOverrides,
  applySync,
  clearOverride,
  dismissSync,
  effectiveHexValue,
  exportPayload,
  filteredGroups,
  modifiedCount,
  overrides,
  parseImport,
  pendingSync,
  proposeSync,
  resetOverrides,
  resolveEffectiveValue,
  search,
  setOverride,
  type TokenEntry,
  type TokenGroup,
} from './theme-customizer/store';
import {
  convertSizeUnit,
  formatSizeValue,
  isSizeToken,
  isUnitlessNumberToken,
  parseSizeValue,
  SIZE_UNITS,
  type SizeUnit,
} from './theme-customizer/sync';

const props = withDefaults(defineProps<{ scrollable?: boolean }>(), { scrollable: false });

const { lang } = useData();
const messages = computed(() => themeMessages(lang.value));

const defaultGroups = ['brand'];
const activeGroups = ref<string[]>([...defaultGroups]);
const message = ref('');
const fileInput = ref<HTMLInputElement | null>(null);
const textMode = ref<Record<string, boolean>>({});

const groupLabel = (key: string): string => messages.value.groups[key] ?? key;
const shortName = (name: string): string => name.replace(/^--uilo-/, '');
const changedIn = (group: TokenGroup): number =>
  group.entries.filter((token) => overrides[token.name]).length;

watch(search, (value) => {
  activeGroups.value = value.trim()
    ? filteredGroups.value.map((group) => group.key)
    : [...defaultGroups];
});

const valueOf = (token: TokenEntry): string =>
  overrides[token.name] ??
  (token.isColor ? effectiveHexValue(token.name) : resolveEffectiveValue(token.name));

const displayValueOf = (token: TokenEntry): string => {
  if (overrides[token.name]) return overrides[token.name];
  if (/^var\(/.test(token.defaultValue)) return token.defaultValue;
  return token.isColor ? effectiveHexValue(token.name) : resolveEffectiveValue(token.name);
};

const onValue = (name: string, value: string | number): void => {
  if (isSizeToken(name)) textMode.value = { ...textMode.value, [name]: true };
  setOverride(name, String(value));
};

const onValueCommit = (name: string, value: string): void => {
  if (value.trim()) proposeSync(name, value, lang.value);
};

const onColor = (name: string, value: string): void => {
  setOverride(name, value);
};

const onColorCommit = (name: string, value: string): void => {
  proposeSync(name, value, lang.value);
};

const unitOptions = SIZE_UNITS.map((unit) => ({ label: unit, value: unit }));
const sizeValueOf = (token: TokenEntry) => parseSizeValue(valueOf(token));
const sizeTextMode = (token: TokenEntry): boolean => {
  const explicit = textMode.value[token.name];
  if (explicit !== undefined) return explicit;
  if (!overrides[token.name] && /^var\(/.test(token.defaultValue)) return true;
  return sizeValueOf(token) === null;
};
const sizeNumber = (token: TokenEntry): number => sizeValueOf(token)?.number ?? 0;
const sizeUnit = (token: TokenEntry): SizeUnit => sizeValueOf(token)?.unit ?? 'px';
const sizePrecision = (token: TokenEntry): number => {
  if (isUnitlessNumberToken(token.name)) {
    const decimals = String(sizeNumber(token)).split('.')[1]?.length ?? 0;
    return Math.min(2, decimals);
  }
  if (sizeUnit(token) === 'px' || sizeUnit(token) === '%') return 0;
  const decimals = String(sizeNumber(token)).split('.')[1]?.length ?? 0;
  return Math.min(4, decimals);
};
const sizeStep = (token: TokenEntry): number => {
  if (isUnitlessNumberToken(token.name)) {
    return token.name.includes('font-weight') ? 100 : 0.05;
  }
  if (token.name.startsWith('--uilo-letter-spacing')) return 0.01;
  return sizeUnit(token) === 'px' ? 1 : 0.1;
};
const sizeMin = (token: TokenEntry): number =>
  token.name.startsWith('--uilo-letter-spacing') ? -99 : 0;

const toggleSizeMode = (token: TokenEntry): void => {
  if (sizeTextMode(token) && sizeValueOf(token) === null) return;
  textMode.value = { ...textMode.value, [token.name]: !sizeTextMode(token) };
};

const onSizeNumber = (token: TokenEntry, value: number | null): void => {
  if (value === null) {
    clearToken(token.name);
    return;
  }
  if (isUnitlessNumberToken(token.name)) {
    setOverride(token.name, String(value));
    return;
  }
  setOverride(token.name, formatSizeValue({ number: value, unit: sizeUnit(token) }));
};

const onSizeCommit = (token: TokenEntry): void => {
  proposeSync(token.name, valueOf(token), lang.value);
};

const onSizeUnit = (token: TokenEntry, value: string | number): void => {
  const next = convertSizeUnit(valueOf(token), String(value) as SizeUnit);
  if (!next) return;
  setOverride(token.name, next);
  proposeSync(token.name, next, lang.value);
};

const clearToken = (name: string): void => {
  if (pendingSync.value?.source === name) dismissSync();
  clearOverride(name);
  if (isSizeToken(name)) {
    textMode.value = Object.fromEntries(
      Object.entries(textMode.value).filter(([key]) => key !== name),
    );
  }
};

const doReset = (): void => {
  resetOverrides();
  message.value = messages.value.resetDone;
};

const doExport = (): void => {
  const blob = new Blob([exportPayload()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'uilo-theme.json';
  link.click();
  URL.revokeObjectURL(url);
  message.value = messages.value.exported;
};

const onFile = async (event: Event): Promise<void> => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  try {
    const next = parseImport(await file.text());
    applyOverrides(next);
    message.value = messages.value.imported(Object.keys(next).length);
  } catch {
    message.value = messages.value.importError;
  }
  input.value = '';
};
</script>

<template>
  <section
    class="page-theme-form"
    :class="{ 'is-scrollable': props.scrollable }"
    :aria-label="messages.panelTitle"
  >
    <div class="page-theme-form__toolbar">
      <UInput
        v-model="search"
        class="page-theme-form__search"
        size="sm"
        clearable
        :placeholder="messages.search"
      />
      <span class="page-theme-form__count">{{ messages.modified(modifiedCount) }}</span>
      <UPopconfirm
        variant="danger"
        :title="messages.resetConfirm"
        :confirm-text="messages.reset"
        :cancel-text="messages.cancel"
        @confirm="doReset"
      >
        <UButton size="sm" variant="ghost">{{ messages.reset }}</UButton>
      </UPopconfirm>
    </div>

    <UAlert v-if="message" :title="message" variant="info" closable @close="message = ''" />

    <div v-if="pendingSync" class="page-theme-form__sync" role="group" aria-live="polite">
      <div class="page-theme-form__sync-copy">
        <p class="page-theme-form__sync-title">
          {{ messages.syncTitle(pendingSync.sourceLabel, pendingSync.familyLabel) }}
        </p>
        <p class="page-theme-form__sync-body">
          {{ messages.syncBody(pendingSync.candidates.length) }}
        </p>
      </div>
      <div class="page-theme-form__sync-actions">
        <UButton size="sm" variant="primary" @click="applySync">
          {{ messages.syncConfirm }}
        </UButton>
        <UButton size="sm" variant="ghost" @click="dismissSync">
          {{ messages.syncCancel }}
        </UButton>
      </div>
    </div>

    <div class="page-theme-form__collapse">
      <UCollapse v-model="activeGroups" :bordered="false">
        <UCollapseItem
          v-for="group in filteredGroups"
          :key="group.key"
          :name="group.key"
          :title="groupLabel(group.key)"
        >
          <template #title>
            <span class="page-theme-form__group-title">{{ groupLabel(group.key) }}</span>
          </template>
          <template #extra>
            <span v-if="changedIn(group)" class="page-theme-form__changed">
              {{ changedIn(group) }}
            </span>
            <span class="page-theme-form__group-count">{{ group.entries.length }}</span>
          </template>
          <div class="page-theme-form__rows">
            <div
              v-for="token in group.entries"
              :key="token.name"
              class="page-theme-form__row"
              :class="{ 'is-overridden': overrides[token.name] }"
            >
              <div
                class="page-theme-form__label-group"
                :title="`${token.labelZh} · ${token.name} · ${token.defaultValue}`"
              >
                <span class="page-theme-form__label">{{ token.labelZh }}</span>
                <code class="page-theme-form__name">{{ shortName(token.name) }}</code>
              </div>
              <div class="page-theme-form__control">
                <template v-if="token.isColor">
                  <UColorPicker
                    :model-value="valueOf(token)"
                    size="sm"
                    :label="token.name"
                    :show-value="false"
                    @update:model-value="onColor(token.name, $event)"
                    @change="onColorCommit(token.name, $event)"
                  />
                  <UInput
                    class="page-theme-form__value"
                    :model-value="displayValueOf(token)"
                    size="sm"
                    :aria-label="`${token.name} value`"
                    @update:model-value="onValue(token.name, $event)"
                    @change="onValueCommit(token.name, $event)"
                  />
                </template>
                <template v-else-if="isSizeToken(token.name)">
                  <template v-if="!sizeTextMode(token)">
                    <UInputNumber
                      class="page-theme-form__number"
                      :model-value="sizeNumber(token)"
                      size="sm"
                      :min="sizeMin(token)"
                      :max="9999"
                      :step="sizeStep(token)"
                      :precision="sizePrecision(token)"
                      :aria-label="`${token.name} value`"
                      @update:model-value="onSizeNumber(token, $event)"
                      @change="onSizeCommit(token)"
                    />
                    <span v-if="!isUnitlessNumberToken(token.name)" class="page-theme-form__unit">
                      <USelect
                        :model-value="sizeUnit(token)"
                        :options="unitOptions"
                        size="sm"
                        :aria-label="messages.unit"
                        @update:model-value="onSizeUnit(token, $event)"
                      />
                    </span>
                  </template>
                  <UInput
                    v-else
                    class="page-theme-form__value"
                    :model-value="displayValueOf(token)"
                    size="sm"
                    :aria-label="`${token.name} value`"
                    :title="messages.variableHint"
                    @update:model-value="onValue(token.name, $event)"
                    @change="onValueCommit(token.name, $event)"
                  />
                  <UButton
                    class="page-theme-form__mode"
                    size="sm"
                    variant="ghost"
                    :aria-label="sizeTextMode(token) ? messages.numberMode : messages.textMode"
                    :title="sizeTextMode(token) ? messages.numberMode : messages.textMode"
                    :disabled="sizeTextMode(token) && sizeValueOf(token) === null"
                    @click="toggleSizeMode(token)"
                  >
                    {{ sizeTextMode(token) ? '123' : 'Aa' }}
                  </UButton>
                </template>
                <UInput
                  v-else
                  class="page-theme-form__value"
                  :model-value="displayValueOf(token)"
                  size="sm"
                  :aria-label="`${token.name} value`"
                  @update:model-value="onValue(token.name, $event)"
                  @change="onValueCommit(token.name, $event)"
                />
                <UButton
                  v-if="overrides[token.name]"
                  class="page-theme-form__clear"
                  size="sm"
                  variant="ghost"
                  :aria-label="messages.clear"
                  :title="messages.clear"
                  @click="clearToken(token.name)"
                >
                  ↺
                </UButton>
              </div>
            </div>
          </div>
        </UCollapseItem>
      </UCollapse>
    </div>

    <p v-if="!filteredGroups.length" class="page-theme-form__empty">{{ messages.noResults }}</p>

    <footer class="page-theme-form__footer">
      <UButton variant="secondary" @click="fileInput?.click()">{{ messages.import }}</UButton>
      <UButton variant="primary" @click="doExport">{{ messages.export }}</UButton>
      <input
        ref="fileInput"
        class="page-theme-form__file"
        type="file"
        accept="application/json,.json"
        @change="onFile"
      />
    </footer>
  </section>
</template>

<style scoped>
.page-theme-form {
  display: flex;
  flex-direction: column;
  min-height: 0;
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
}

.page-theme-form.is-scrollable {
  flex: 1;
  height: 100%;
}

.page-theme-form__toolbar {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.page-theme-form__search {
  flex: 1;
  min-width: 0;
}

.page-theme-form__count {
  flex: none;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  white-space: nowrap;
}

.page-theme-form :deep(.u-alert) {
  margin: var(--uilo-space-3) var(--uilo-space-4) 0;
}

.page-theme-form__sync {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
  margin: var(--uilo-space-3) var(--uilo-space-4) 0;
  padding: var(--uilo-space-3);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 8%, transparent);
  border-left: 2px solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-sm);
}

.page-theme-form__sync-copy {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
}

.page-theme-form__sync-title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.page-theme-form__sync-body {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.page-theme-form__sync-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.page-theme-form__collapse {
  flex: 1;
  padding: 0 var(--uilo-space-4);
  overflow: auto;
}

.is-scrollable .page-theme-form__collapse {
  min-height: 0;
}

.page-theme-form__group-title {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.page-theme-form__changed {
  min-width: 18px;
  padding: 0 var(--uilo-space-1);
  color: var(--uilo-color-action-primary-fg);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  text-align: center;
  background: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
}

.page-theme-form__group-count {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.page-theme-form__rows {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
}

.page-theme-form__row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-2) 0;
}

.page-theme-form__row.is-overridden {
  margin-inline: calc(var(--uilo-space-2) * -1);
  padding-inline: var(--uilo-space-2);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 8%, transparent);
  border-left: 2px solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-sm);
}

.page-theme-form__label-group {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.page-theme-form__label {
  display: -webkit-box;
  overflow: hidden;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-tight);
  word-break: break-word;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.page-theme-form__name {
  overflow: hidden;
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.page-theme-form__control {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: var(--uilo-space-1);
  width: 100%;
}

.page-theme-form__control :deep(.u-color-picker__chevron) {
  display: none;
}

.page-theme-form__value,
.page-theme-form__number {
  flex: 1;
  min-width: 0;
}

.page-theme-form__unit {
  flex: none;
  width: 72px;
}

.page-theme-form__mode {
  flex: none;
}

.page-theme-form__value :deep(input) {
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.page-theme-form__clear {
  flex: none;
}

.page-theme-form__empty {
  margin: 0;
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-13);
}

.page-theme-form__footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border-top: 1px solid var(--uilo-color-border-subtle);
}

.page-theme-form__file {
  display: none;
}

@media (max-width: 767px) {
  .page-theme-form__row {
    flex-direction: column;
    align-items: stretch;
  }

  .page-theme-form__control {
    width: 100%;
  }
}
</style>
