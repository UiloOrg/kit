/** 骨架排列方向。 */
export type AppShellDirection = 'horizontal' | 'vertical';

/** 应用骨架属性。 */
export interface UAppShellProps {
  /**
   * 排列方向；默认为 `auto`，含页头或页脚时自动纵向排列。
   * @default 'auto'
   */
  direction?: AppShellDirection | 'auto';
  /**
   * 根元素标签。
   * @default 'div'
   */
  tag?: string;
}

/** 页头属性。 */
export interface UAppHeaderProps {
  /**
   * 高度，任意 CSS 长度。
   * @default '60px'
   */
  height?: string;
  /**
   * 根元素标签。
   * @default 'header'
   */
  tag?: string;
}

/** 侧栏属性。 */
export interface UAppAsideProps {
  /**
   * 宽度，任意 CSS 长度。
   * @default '300px'
   */
  width?: string;
  /**
   * 根元素标签。
   * @default 'aside'
   */
  tag?: string;
}

/** 主内容区属性。 */
export interface UAppMainProps {
  /**
   * 根元素标签。
   * @default 'main'
   */
  tag?: string;
}

/** 页脚属性。 */
export interface UAppFooterProps {
  /**
   * 高度，任意 CSS 长度。
   * @default '60px'
   */
  height?: string;
  /**
   * 根元素标签。
   * @default 'footer'
   */
  tag?: string;
}

/** 共享插槽。 */
export interface Slots {
  /** 子元素。 */
  default: () => unknown;
}
