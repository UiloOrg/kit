import { beforeEach, describe, expect, it } from 'vitest';

import {
  devicePreviewDevice,
  devicePreviewMode,
  loadDevicePreviewState,
  restoreDevicePreview,
  setDevicePreviewDevice,
  setDevicePreviewMode,
  toggleDevicePreview,
} from '../../docs/.vitepress/components/device-preview/store';

const STORAGE_KEY = 'uilo_device_preview';

interface StoredState {
  enabled?: boolean;
  device?: string;
}

const readStored = (): StoredState | null => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as StoredState) : null;
};

beforeEach(() => {
  localStorage.clear();
  devicePreviewMode.value = false;
  devicePreviewDevice.value = 'iphone';
  loadDevicePreviewState();
});

describe('device preview store', () => {
  it('没有缓存时保持关闭', () => {
    loadDevicePreviewState();
    restoreDevicePreview();

    expect(devicePreviewMode.value).toBe(false);
    expect(devicePreviewDevice.value).toBe('iphone');
  });

  it('从缓存恢复开启状态与设备', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled: true, device: 'ipad' }));

    loadDevicePreviewState();
    restoreDevicePreview();

    expect(devicePreviewMode.value).toBe(true);
    expect(devicePreviewDevice.value).toBe('ipad');
  });

  it('切换入口时写入缓存', () => {
    toggleDevicePreview();

    expect(devicePreviewMode.value).toBe(true);
    expect(readStored()).toEqual({ enabled: true, device: 'iphone' });

    toggleDevicePreview();

    expect(devicePreviewMode.value).toBe(false);
    expect(readStored()).toEqual({ enabled: false, device: 'iphone' });
  });

  it('自动关闭不覆盖用户的开启偏好', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled: true, device: 'iphone' }));
    loadDevicePreviewState();
    restoreDevicePreview();

    setDevicePreviewMode(false);
    expect(readStored()?.enabled).toBe(true);

    restoreDevicePreview();
    expect(devicePreviewMode.value).toBe(true);
  });

  it('选择设备时写入缓存', () => {
    setDevicePreviewDevice('ipad');

    expect(devicePreviewDevice.value).toBe('ipad');
    expect(readStored()).toEqual({ enabled: false, device: 'ipad' });
  });

  it('忽略损坏或非法的缓存', () => {
    localStorage.setItem(STORAGE_KEY, '{broken');

    loadDevicePreviewState();
    restoreDevicePreview();
    expect(devicePreviewMode.value).toBe(false);
    expect(devicePreviewDevice.value).toBe('iphone');

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ enabled: 'yes', device: 'watch' }));
    loadDevicePreviewState();
    restoreDevicePreview();
    expect(devicePreviewMode.value).toBe(false);
    expect(devicePreviewDevice.value).toBe('iphone');
  });
});
