import { mount } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import { describe, expect, it } from 'vitest';

import { getDefaultOverlayContainer } from '@uilo/kit-overlay';

import { UiloConfigProvider, defaultUiloConfig, useUiloConfig, useUiloLocale } from '../src';

const Reader = defineComponent({
  setup() {
    const config = useUiloConfig();
    const { t, locale } = useUiloLocale();
    return () =>
      h('div', `${locale.value}|${config.value.size}|${config.value.zIndex}|${t('greet')}`);
  },
});

describe('全局配置', () => {
  it('未包裹 Provider 时使用默认值', () => {
    const wrapper = mount(Reader);
    expect(wrapper.text()).toBe('zh-CN|md|2000|greet');
  });

  it('覆盖默认语言与密度', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { locale: 'en-US', size: 'lg' } },
      slots: { default: () => h(Reader) },
    });
    expect(wrapper.text()).toContain('en-US|lg|2000');
  });

  it('嵌套 Provider 继承并覆盖', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { locale: 'en-US', zIndex: 3000 } },
      slots: {
        default: () =>
          h(UiloConfigProvider, { config: { size: 'sm' } }, { default: () => h(Reader) }),
      },
    });
    expect(wrapper.text()).toContain('en-US|sm|3000');
  });

  it('文案按当前语言取值并回退', () => {
    const config = {
      locale: 'zh-CN',
      fallbackLocale: 'en-US',
      size: 'md' as const,
      zIndex: 2000,
      classPrefix: 'u',
      theme: 'light' as const,
      messages: { 'en-US': { greet: 'Hello' } },
    };
    const wrapper = mount(UiloConfigProvider, {
      props: { config },
      slots: { default: () => h(Reader) },
    });
    expect(wrapper.text()).toContain('Hello');
  });

  it('默认配置是中文与 md', () => {
    expect(defaultUiloConfig.locale).toBe('zh-CN');
    expect(defaultUiloConfig.size).toBe('md');
  });
});

describe('全局浮层挂载点', () => {
  it('Provider 可配置全局挂载点并在卸载后恢复', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { overlayContainer: target } },
      slots: { default: () => h('div') },
    });
    expect(getDefaultOverlayContainer()).toBe(target);
    wrapper.unmount();
    expect(getDefaultOverlayContainer()).toBeNull();
  });
});
