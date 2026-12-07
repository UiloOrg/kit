import { onBeforeUnmount, ref, watch, type Ref } from 'vue';

export interface PreviewSize {
  width: number;
  height: number;
}

export const PREVIEW_PADDING = 16;

/**
 * 计算设备预览缩放比例：完整展示设备尺寸且不超过 1:1。
 * 舞台放不下设备尺寸时缩小，放得下时保持原始尺寸。
 */
export const fitPreviewScale = (
  stage: PreviewSize,
  preset: PreviewSize,
  padding = PREVIEW_PADDING,
): number => {
  if (preset.width <= 0 || preset.height <= 0) return 1;
  const width = stage.width - padding * 2;
  const height = stage.height - padding * 2;
  if (width <= 0 || height <= 0) return 1;
  return Math.min(1, width / preset.width, height / preset.height);
};

/**
 * 让预览舞台中的设备框等比缩放并完整可见。
 * 尺寸变化由 ResizeObserver 驱动，避免固定间隔轮询。
 */
export const usePreviewFitScale = (
  stage: Ref<HTMLElement | null>,
  preset: Ref<PreviewSize>,
  active: Ref<boolean>,
): Ref<number> => {
  const scale = ref(1);
  let observer: ResizeObserver | null = null;

  const measure = (): void => {
    const element = stage.value;
    if (!active.value || !element || !preset.value.width || !preset.value.height) {
      scale.value = 1;
      return;
    }
    scale.value = fitPreviewScale(
      { width: element.clientWidth, height: element.clientHeight },
      preset.value,
    );
  };

  const connect = (): void => {
    observer?.disconnect();
    observer = null;
    if (!active.value || !stage.value) {
      measure();
      return;
    }
    observer = new ResizeObserver(measure);
    observer.observe(stage.value);
    measure();
  };

  watch([stage, preset, active], connect, { immediate: true });

  onBeforeUnmount(() => observer?.disconnect());

  return scale;
};
