import { MOBILE_VIEWPORT } from '../../report-config.ts';

export interface DevicePreset {
  id: 'android-phone' | 'android-tablet' | 'iphone' | 'ipad';
  labelKey: 'androidPhone' | 'androidTablet' | 'iphone' | 'ipad';
  fullLabel: string;
  width: number;
  height: number;
  dpr: number;
  homeIndicator: boolean;
}

export interface DevicePreviewMessages {
  trigger: string;
  triggerHint: string;
  title: string;
  deviceGroup: string;
  androidPhone: string;
  androidTablet: string;
  iphone: string;
  ipad: string;
  openInNew: string;
  frameLabel: string;
  codeLabel: string;
  outlineToggle: string;
  outlineTitle: string;
  outlineEmpty: string;
}

const MESSAGES: Record<string, DevicePreviewMessages> = {
  'zh-CN': {
    trigger: '响应式预览',
    triggerHint: '切换响应式预览，检查移动端布局',
    title: '预览',
    deviceGroup: '设备尺寸',
    androidPhone: '安卓手机',
    androidTablet: '安卓平板',
    iphone: 'iPhone',
    ipad: 'iPad',
    openInNew: '独立窗口打开',
    frameLabel: '响应式示例预览',
    codeLabel: '示例代码',
    outlineToggle: '目录',
    outlineTitle: '本页目录',
    outlineEmpty: '暂无目录',
  },
  'en-US': {
    trigger: 'Responsive preview',
    triggerHint: 'Toggle responsive preview to inspect mobile layouts',
    title: 'Preview',
    deviceGroup: 'Device size',
    androidPhone: 'Android',
    androidTablet: 'Tablet',
    iphone: 'iPhone',
    ipad: 'iPad',
    openInNew: 'Open in standalone window',
    frameLabel: 'Responsive example preview',
    codeLabel: 'Example code',
    outlineToggle: 'Contents',
    outlineTitle: 'On this page',
    outlineEmpty: 'No headings',
  },
};

export const devicePreviewMessages = (lang: string): DevicePreviewMessages =>
  MESSAGES[lang.startsWith('en') ? 'en-US' : 'zh-CN'] ?? MESSAGES['zh-CN'];

export const ANDROID_PHONE_PRESET: DevicePreset = {
  id: 'android-phone',
  labelKey: 'androidPhone',
  fullLabel: 'Android phone',
  width: 360,
  height: 800,
  dpr: 3,
  homeIndicator: false,
};

export const ANDROID_TABLET_PRESET: DevicePreset = {
  id: 'android-tablet',
  labelKey: 'androidTablet',
  fullLabel: 'Android tablet',
  width: 800,
  height: 1280,
  dpr: 2,
  homeIndicator: false,
};

export const IPHONE_PRESET: DevicePreset = {
  id: 'iphone',
  labelKey: 'iphone',
  fullLabel: 'iPhone',
  width: MOBILE_VIEWPORT.width,
  height: MOBILE_VIEWPORT.height,
  dpr: 3,
  homeIndicator: true,
};

export const IPAD_PRESET: DevicePreset = {
  id: 'ipad',
  labelKey: 'ipad',
  fullLabel: 'iPad',
  width: 768,
  height: 1024,
  dpr: 2,
  homeIndicator: false,
};

export const DEVICE_PRESETS: DevicePreset[] = [
  ANDROID_PHONE_PRESET,
  ANDROID_TABLET_PRESET,
  IPHONE_PRESET,
  IPAD_PRESET,
];
