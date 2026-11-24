/** 宽高比容器属性。 */
export interface UAspectRatioProps {
  /**
   * 宽高比（宽 ÷ 高）。
   * @default 16 / 9
   */
  ratio?: number;
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 共享插槽。 */
export interface Slots {
  /** 填充比例框的内容。 */
  default: () => unknown;
}
