import { ref } from 'vue';

import { DEVICE_PRESETS, IPHONE_PRESET, type DevicePreset } from './i18n';

const STORAGE_KEY = 'uilo_device_preview';

interface StoredDevicePreview {
  enabled: boolean;
  device: DevicePreset['id'];
}

/** 当前文档是否属于组件文档；组件文档保留入口与预览状态。 */
export const devicePreviewAvailable = ref(false);

/** 当前文档是否存在示例；没有示例时只保留入口与状态，不渲染预览卡。 */
export const devicePreviewHasExamples = ref(false);

/** 设备预览是否开启；导航入口与侧栏预览卡共享同一状态。 */
export const devicePreviewMode = ref(false);

/** 当前设备尺寸；刷新或切换文档后沿用最近一次选择。 */
export const devicePreviewDevice = ref<DevicePreset['id']>(IPHONE_PRESET.id);

/** 用户是否希望开启预览；与临时关闭分离，避免自动关闭覆盖缓存。 */
const devicePreviewPreferred = ref(false);

const isDeviceId = (value: unknown): value is DevicePreset['id'] =>
  typeof value === 'string' && DEVICE_PRESETS.some((preset) => preset.id === value);

const readStored = (): Partial<StoredDevicePreview> => {
  if (typeof localStorage === 'undefined') return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (!parsed || typeof parsed !== 'object') return {};
    const state = parsed as Record<string, unknown>;
    return {
      enabled: typeof state.enabled === 'boolean' ? state.enabled : undefined,
      device: isDeviceId(state.device) ? state.device : undefined,
    };
  } catch {
    return {};
  }
};

const writeStored = (): void => {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ enabled: devicePreviewPreferred.value, device: devicePreviewDevice.value }),
    );
  } catch {
    // 隐私模式或存储不可用时保留内存状态
  }
};

/** 从本地缓存恢复用户偏好；在客户端挂载后调用，避免 SSR 与首帧不一致。 */
export const loadDevicePreviewState = (): void => {
  const stored = readStored();
  devicePreviewPreferred.value = stored.enabled ?? false;
  if (stored.device) devicePreviewDevice.value = stored.device;
};

/** 按用户偏好重新开启预览；仅在页面可用且非窄屏时调用。 */
export const restoreDevicePreview = (): void => {
  if (devicePreviewPreferred.value) devicePreviewMode.value = true;
};

/**
 * 设置当前预览状态。
 * 自动关闭（离开组件页、窄屏）不传 persist，避免覆盖用户希望开启的偏好。
 */
export const setDevicePreviewMode = (value: boolean, persist = false): void => {
  devicePreviewMode.value = value;
  if (!persist) return;
  devicePreviewPreferred.value = value;
  writeStored();
};

export const setDevicePreviewDevice = (value: DevicePreset['id']): void => {
  devicePreviewDevice.value = value;
  writeStored();
};

export const toggleDevicePreview = (): void => {
  setDevicePreviewMode(!devicePreviewMode.value, true);
};
