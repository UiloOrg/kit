import { computed, ref, watch, type Ref } from 'vue';

export interface ControllableStateOptions<T> {
  /** 受控值；传入时以内层值为准。 */
  value?: Ref<T | undefined>;
  /** 非受控初始值。 */
  defaultValue: T;
  /** 每次设置时回调，无论受控与否。 */
  onChange?: (value: T) => void;
}

export interface ControllableState<T> {
  /** 当前值。 */
  state: Ref<T>;
  /** 设置值；受控模式下只通知 onChange。 */
  setState: (value: T) => void;
}

/**
 * 统一受控/非受控状态，供 v-model 组件复用。
 */
export const useControllableState = <T>(
  options: ControllableStateOptions<T>,
): ControllableState<T> => {
  const inner = ref(options.defaultValue) as Ref<T>;
  const state = computed(() => options.value?.value ?? inner.value) as Ref<T>;

  watch(
    () => options.value?.value,
    (next) => {
      if (next !== undefined) inner.value = next;
    },
  );

  const setState = (value: T): void => {
    if (options.value?.value === undefined) inner.value = value;
    options.onChange?.(value);
  };

  return { state, setState };
};
