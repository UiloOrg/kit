import { createApp, h, shallowRef, type Component } from 'vue';

import { resolveOverlayContainer, type OverlayTarget } from './index';

/** 命令式浮层控制句柄。 */
export interface OverlayHandle<P extends object> {
  /** 更新组件 props。 */
  update: (props: Partial<P>) => void;
  /** 关闭并卸载。 */
  close: () => void;
}

export interface OpenOverlayOptions<P extends object> {
  /** 要渲染的组件。 */
  component: Component;
  /** 组件 props。 */
  props?: P | undefined;
  /** 组件事件，键名不带 `on`，如 `{ close: fn }`。 */
  events?: Record<string, (...args: unknown[]) => void> | undefined;
  /** 组件插槽。 */
  slots?: Record<string, (...args: unknown[]) => unknown> | undefined;
  /** 容器类型，决定 `uilo-overlay-container--<kind>`。 */
  kind?: string;
  /** 单次挂载点；默认使用全局挂载点。 */
  appendTo?: OverlayTarget | undefined;
  /** 关闭后回调。 */
  onClose?: (() => void) | undefined;
}

/**
 * 命令式打开浮层，挂到 `uilo-overlay-container--<kind>` 或单次 `appendTo`。
 * 组件的 `update:open(false)` 会自动触发关闭。
 */
export const openOverlay = <P extends object>(options: OpenOverlayOptions<P>): OverlayHandle<P> => {
  const noop = { update: () => undefined, close: () => undefined };
  if (typeof document === 'undefined') return noop;

  const target = resolveOverlayContainer(options.kind ?? 'overlay', options.appendTo);
  const parent = typeof target === 'string' ? document.body : target;
  const host = document.createElement('div');
  parent.appendChild(host);

  const state = shallowRef<Record<string, unknown>>({
    ...(options.props as Record<string, unknown>),
  });
  let closed = false;
  let app: ReturnType<typeof createApp> | null = null;

  const close = (): void => {
    if (closed) return;
    closed = true;
    app?.unmount();
    host.remove();
    options.onClose?.();
  };

  const eventProps = Object.fromEntries(
    Object.entries(options.events ?? {}).map(([key, handler]) => [
      `on${key.charAt(0).toUpperCase()}${key.slice(1)}`,
      handler,
    ]),
  );

  state.value = {
    ...state.value,
    ...eventProps,
    'onUpdate:open': (open: boolean) => {
      const handler = state.value['onUpdate:open'];
      if (typeof handler === 'function') (handler as (open: boolean) => void)(open);
      if (!open) close();
    },
  };

  app = createApp({ render: () => h(options.component, state.value, options.slots) });
  app.mount(host);

  return {
    update: (next: Partial<P>) => {
      state.value = { ...state.value, ...next };
    },
    close,
  };
};
