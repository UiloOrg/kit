import { ref } from 'vue';

/** 当前文档是否属于组件文档；组件文档保留入口与预览状态。 */
export const devicePreviewAvailable = ref(false);

/** 当前文档是否存在示例；没有示例时只保留入口与状态，不渲染预览卡。 */
export const devicePreviewHasExamples = ref(false);

/** 设备预览是否开启；导航入口与侧栏预览卡共享同一状态。 */
export const devicePreviewMode = ref(false);

export const toggleDevicePreview = (): void => {
  devicePreviewMode.value = !devicePreviewMode.value;
};

export const setDevicePreviewMode = (value: boolean): void => {
  devicePreviewMode.value = value;
};
