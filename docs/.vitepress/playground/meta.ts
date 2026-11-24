// 由 scripts/gen-playground-meta.mjs 生成，禁止手改。
export interface PropMeta {
  name: string;
  type: string;
  values?: string[];
}

export interface ComponentMeta {
  name: string;
  package: string;
  props: PropMeta[];
  events: string[];
  slots: string[];
}

export const components: ComponentMeta[] = [
  {
    name: 'UAvatar',
    package: '@uilo/kit-avatar',
    props: [
      {
        name: 'src',
        type: 'string',
      },
      {
        name: 'alt',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'size',
        type: 'AvatarSize | number',
      },
      {
        name: 'shape',
        type: 'AvatarShape',
        values: ['circle', 'square'],
      },
      {
        name: 'fit',
        type: 'AvatarFit',
        values: ['cover', 'contain', 'fill', 'none'],
      },
      {
        name: 'status',
        type: 'AvatarStatus',
        values: ['online', 'offline', 'busy'],
      },
    ],
    events: [],
    slots: ['default', 'fallback', 'status'],
  },
  {
    name: 'UBadge',
    package: '@uilo/kit-badge',
    props: [
      {
        name: 'variant',
        type: 'BadgeVariant',
        values: ['neutral', 'info', 'success', 'warning', 'danger'],
      },
      {
        name: 'dot',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'value',
        type: 'number | string',
      },
      {
        name: 'max',
        type: 'number',
      },
      {
        name: 'showZero',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hidden',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'color',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UButton',
    package: '@uilo/kit-button',
    props: [
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loadingSize',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'loadingColor',
        type: 'string',
      },
      {
        name: 'block',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        values: ['button', 'submit', 'reset'],
      },
      {
        name: 'variant',
        type: 'ButtonVariant',
        values: ['primary', 'secondary', 'ghost', 'danger'],
      },
      {
        name: 'size',
        type: 'ButtonSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'plain',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'link',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'text',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'round',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'circle',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'dashed',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'autofocus',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tag',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'loadingLabel',
        type: 'string',
      },
      {
        name: 'icon',
        type: 'Component',
      },
      {
        name: 'iconRight',
        type: 'Component',
      },
      {
        name: 'loadingIcon',
        type: 'Component',
      },
    ],
    events: ['click'],
    slots: ['default', 'icon', 'icon-right', 'loading'],
  },
  {
    name: 'UButtonGroup',
    package: '@uilo/kit-button-group',
    props: [
      {
        name: 'size',
        type: 'ButtonGroupSize',
      },
      {
        name: 'variant',
        type: 'ButtonGroupVariant',
      },
      {
        name: 'vertical',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UIcon',
    package: '@uilo/kit-icon',
    props: [
      {
        name: 'size',
        type: 'IconSize | number',
      },
      {
        name: 'name',
        type: 'IconName',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'spin',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'ULink',
    package: '@uilo/kit-link',
    props: [
      {
        name: 'href',
        type: 'string',
      },
      {
        name: 'target',
        type: "'_self' | '_blank'",
        values: ['_self', '_blank'],
      },
      {
        name: 'variant',
        type: 'LinkVariant',
        values: ['primary', 'muted', 'danger'],
      },
      {
        name: 'underline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'rel',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['click'],
    slots: ['default', 'icon', 'icon-right'],
  },
  {
    name: 'UCheckbox',
    package: '@uilo/kit-checkbox',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'indeterminate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['default'],
  },
  {
    name: 'UForm',
    package: '@uilo/kit-form',
    props: [
      {
        name: 'labelPosition',
        type: 'FormLabelPosition',
      },
      {
        name: 'labelWidth',
        type: 'string | number',
      },
      {
        name: 'labelAlign',
        type: 'FormLabelAlign',
      },
    ],
    events: ['submit'],
    slots: ['default'],
  },
  {
    name: 'UFormField',
    package: '@uilo/kit-form-field',
    props: [
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'hint',
        type: 'string',
      },
      {
        name: 'error',
        type: 'string',
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'htmlFor',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'labelPosition',
        type: 'FormLabelPosition',
      },
    ],
    events: [],
    slots: ['default', 'label', 'message'],
  },
  {
    name: 'UInput',
    package: '@uilo/kit-input',
    props: [
      {
        name: 'modelValue',
        type: 'string | number',
      },
      {
        name: 'type',
        type: "'text' | 'password' | 'email' | 'search' | 'number' | 'url' | 'tel'",
        values: ['text', 'password', 'email', 'search', 'number', 'url', 'tel'],
      },
      {
        name: 'size',
        type: 'InputSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'autocomplete',
        type: 'string',
      },
      {
        name: 'clearLabel',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'input', 'change', 'clear', 'focus', 'blur', 'prepend', 'append'],
    slots: ['prepend', 'prefix', 'suffix', 'append'],
  },
  {
    name: 'UInputNumber',
    package: '@uilo/kit-input-number',
    props: [
      {
        name: 'modelValue',
        type: 'number | null',
      },
      {
        name: 'min',
        type: 'number',
      },
      {
        name: 'max',
        type: 'number',
      },
      {
        name: 'step',
        type: 'number',
      },
      {
        name: 'stepStrictly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'precision',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearLabel',
        type: 'string',
      },
      {
        name: 'size',
        type: 'InputNumberSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'controls',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'controlsPosition',
        type: 'InputNumberControlsPosition',
        values: ['both', 'right'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'valueOnClear',
        type: 'InputNumberValueOnClear',
        values: ['min', 'max'],
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'increaseLabel',
        type: 'string',
      },
      {
        name: 'decreaseLabel',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change', 'overlimit', 'focus', 'blur'],
    slots: ['suffix'],
  },
  {
    name: 'ULabel',
    package: '@uilo/kit-label',
    props: [
      {
        name: 'text',
        type: 'string',
      },
      {
        name: 'htmlFor',
        type: 'string',
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'LabelSize',
        values: ['sm', 'md', 'lg'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'URadio',
    package: '@uilo/kit-radio',
    props: [
      {
        name: 'modelValue',
        type: 'string | number | boolean',
      },
      {
        name: 'value',
        type: 'string | number | boolean',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'URadioGroup',
    package: '@uilo/kit-radio-group',
    props: [
      {
        name: 'modelValue',
        type: 'string | number',
      },
      {
        name: 'options',
        type: 'RadioOption[]',
      },
      {
        name: 'direction',
        type: "'horizontal' | 'vertical'",
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'name',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'USelect',
    package: '@uilo/kit-select',
    props: [
      {
        name: 'modelValue',
        type: 'SelectValue | SelectValue[]',
      },
      {
        name: 'options',
        type: 'SelectOption[]',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'multiple',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'remote',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'remoteMethod',
        type: '(query: string) => Promise<SelectOption[]>',
      },
      {
        name: 'debounce',
        type: 'number',
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'loadingText',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'multipleLimit',
        type: 'number',
      },
      {
        name: 'collapseTags',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxCollapseTags',
        type: 'number',
      },
      {
        name: 'filterMethod',
        type: '(query: string, option: SelectOption) => boolean',
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'noDataText',
        type: 'string',
      },
      {
        name: 'noMatchText',
        type: 'string',
      },
      {
        name: 'allowCreate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'defaultFirstOption',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placement',
        type: "'bottom' | 'top'",
        values: ['bottom', 'top'],
      },
      {
        name: 'adaptive',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'search', 'clear', 'removeTag', 'visibleChange'],
    slots: ['prefix', 'suffix', 'option'],
  },
  {
    name: 'USlider',
    package: '@uilo/kit-slider',
    props: [
      {
        name: 'modelValue',
        type: 'number',
      },
      {
        name: 'min',
        type: 'number',
      },
      {
        name: 'max',
        type: 'number',
      },
      {
        name: 'step',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showValue',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'USwitch',
    package: '@uilo/kit-switch',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'onColor',
        type: 'string',
      },
      {
        name: 'offColor',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'UTextarea',
    package: '@uilo/kit-textarea',
    props: [
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'rows',
        type: 'number',
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'resize',
        type: "'none' | 'vertical' | 'horizontal' | 'both'",
        values: ['none', 'vertical', 'horizontal', 'both'],
      },
      {
        name: 'maxlength',
        type: 'number',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'input', 'change'],
    slots: ['suffix'],
  },
  {
    name: 'UUpload',
    package: '@uilo/kit-upload',
    props: [
      {
        name: 'accept',
        type: 'string',
      },
      {
        name: 'multiple',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxCount',
        type: 'number',
      },
      {
        name: 'maxSize',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'autoUpload',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'fileList',
        type: 'UploadFile[]',
      },
      {
        name: 'drag',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['select', 'remove', 'exceed', 'change', 'update:fileList'],
    slots: ['default', 'trigger', 'file', 'tip'],
  },
  {
    name: 'UAlert',
    package: '@uilo/kit-alert',
    props: [
      {
        name: 'variant',
        type: 'AlertVariant',
        values: ['info', 'success', 'warning', 'danger'],
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'closable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeLabel',
        type: 'string',
      },
    ],
    events: ['close'],
    slots: ['default', 'title'],
  },
  {
    name: 'UAsyncContent',
    package: '@uilo/kit-async-content',
    props: [],
    events: [],
    slots: ['default', 'loading', 'error', 'sub-component-result-action'],
  },
  {
    name: 'ULoadingBlock',
    package: '@uilo/kit-loading-block',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'text',
        type: 'string',
      },
      {
        name: 'spinnerSize',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
    ],
    events: ['update:open', 'closed'],
    slots: [],
  },
  {
    name: 'ULoadingOverlay',
    package: '@uilo/kit-loading-overlay',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'text',
        type: 'string',
      },
      {
        name: 'spinnerType',
        type: 'LoadingSpinnerType',
        values: ['line', 'point'],
      },
      {
        name: 'spinnerSize',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'background',
        type: 'string',
      },
      {
        name: 'delay',
        type: 'number',
      },
      {
        name: 'minDuration',
        type: 'number',
      },
      {
        name: 'mask',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'closed'],
    slots: [],
  },
  {
    name: 'UProgress',
    package: '@uilo/kit-progress',
    props: [
      {
        name: 'value',
        type: 'number',
      },
      {
        name: 'max',
        type: 'number',
      },
      {
        name: 'size',
        type: 'ProgressSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'variant',
        type: 'ProgressVariant',
        values: ['primary', 'success', 'warning', 'danger'],
      },
      {
        name: 'showLabel',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: [],
    slots: [],
  },
  {
    name: 'UResult',
    package: '@uilo/kit-result',
    props: [
      {
        name: 'status',
        type: 'ResultStatus',
        values: ['empty', 'error', 'success', 'loading'],
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'description',
        type: 'string',
      },
      {
        name: 'size',
        type: 'ResultSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'image',
        type: 'string',
      },
      {
        name: 'imageAlt',
        type: 'string',
      },
      {
        name: 'showIcon',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'actionText',
        type: 'string',
      },
      {
        name: 'actionVariant',
        type: 'ResultActionVariant',
        values: ['primary', 'secondary', 'danger'],
      },
    ],
    events: ['action'],
    slots: ['icon', 'default', 'action'],
  },
  {
    name: 'USkeleton',
    package: '@uilo/kit-skeleton',
    props: [
      {
        name: 'rows',
        type: 'number',
      },
      {
        name: 'animated',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'width',
        type: 'string',
      },
      {
        name: 'height',
        type: 'string',
      },
      {
        name: 'shapes',
        type: 'SkeletonShape[]',
      },
      {
        name: 'fullscreen',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: [],
  },
  {
    name: 'USpinner',
    package: '@uilo/kit-spinner',
    props: [
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | number",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'variant',
        type: "'line' | 'point'",
        values: ['line', 'point'],
      },
      {
        name: 'color',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: [],
    slots: [],
  },
  {
    name: 'UToast',
    package: '@uilo/kit-toast',
    props: [
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'message',
        type: 'string',
      },
      {
        name: 'position',
        type: 'ToastPosition',
        values: ['top', 'bottom', 'center'],
      },
      {
        name: 'type',
        type: 'ToastType',
        values: ['info', 'success', 'warning', 'danger'],
      },
      {
        name: 'duration',
        type: 'number',
      },
      {
        name: 'pauseOnHover',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeLabel',
        type: 'string',
      },
      {
        name: 'offset',
        type: 'number',
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'close', 'closed'],
    slots: ['default'],
  },
  {
    name: 'UAppShell',
    package: '@uilo/kit-app-shell',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppHeader',
    package: '@uilo/kit-app-shell',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppAside',
    package: '@uilo/kit-app-shell',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppMain',
    package: '@uilo/kit-app-shell',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppFooter',
    package: '@uilo/kit-app-shell',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAspectRatio',
    package: '@uilo/kit-aspect-ratio',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UCard',
    package: '@uilo/kit-card',
    props: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'subtitle',
        type: 'string',
      },
      {
        name: 'variant',
        type: "'outlined' | 'plain' | 'raised'",
        values: ['outlined', 'plain', 'raised'],
      },
      {
        name: 'padding',
        type: "'none' | 'sm' | 'md' | 'lg'",
        values: ['none', 'sm', 'md', 'lg'],
      },
    ],
    events: [],
    slots: ['header', 'extra', 'default', 'footer'],
  },
  {
    name: 'UDivider',
    package: '@uilo/kit-divider',
    props: [
      {
        name: 'orientation',
        type: 'DividerOrientation',
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'text',
        type: 'string',
      },
      {
        name: 'dashed',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UGrid',
    package: '@uilo/kit-grid',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UGridCol',
    package: '@uilo/kit-grid',
    props: [],
    events: [],
    slots: ['default'],
  },
  {
    name: 'USplitter',
    package: '@uilo/kit-splitter',
    props: [],
    events: ['resize'],
    slots: ['default'],
  },
  {
    name: 'USplitterPanel',
    package: '@uilo/kit-splitter',
    props: [],
    events: ['resize'],
    slots: ['default'],
  },
  {
    name: 'UStack',
    package: '@uilo/kit-stack',
    props: [
      {
        name: 'direction',
        type: 'StackDirection',
        values: ['row', 'column'],
      },
      {
        name: 'gap',
        type: 'StackGap',
        values: ['none', 'sm', 'md', 'lg'],
      },
      {
        name: 'align',
        type: 'StackAlign',
        values: ['start', 'center', 'end', 'stretch'],
      },
      {
        name: 'justify',
        type: 'StackJustify',
        values: ['start', 'center', 'end', 'between'],
      },
      {
        name: 'wrap',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'USticky',
    package: '@uilo/kit-sticky',
    props: [
      {
        name: 'offsetTop',
        type: 'number | string',
      },
      {
        name: 'zIndex',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'target',
        type: 'string | HTMLElement',
      },
      {
        name: 'mode',
        type: 'StickyMode',
        values: ['auto', 'sticky', 'fixed'],
      },
    ],
    events: ['change'],
    slots: ['default'],
  },
  {
    name: 'UTabs',
    package: '@uilo/kit-tabs',
    props: [
      {
        name: 'tabs',
        type: 'TabItem[]',
      },
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
      },
      {
        name: 'type',
        type: 'TabsType',
        values: ['line', 'card', 'card-border', 'icon'],
      },
      {
        name: 'sticky',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'stickyOffset',
        type: 'number | string',
      },
      {
        name: 'showAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'animated',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'fillScreen',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tabAutoWidth',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'scrollspy',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'duration',
        type: 'number',
      },
    ],
    events: ['update:modelValue', 'change', 'scroll', 'show-all-change'],
    slots: ['default', 'line', 'icon', 'show-all'],
  },
  {
    name: 'UToolbar',
    package: '@uilo/kit-toolbar',
    props: [
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'sticky',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['start', 'default', 'end'],
  },
  {
    name: 'UBreadcrumb',
    package: '@uilo/kit-breadcrumb',
    props: [
      {
        name: 'items',
        type: 'BreadcrumbItem[]',
      },
      {
        name: 'separator',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['navigate'],
    slots: ['item'],
  },
  {
    name: 'UMenu',
    package: '@uilo/kit-menu',
    props: [
      {
        name: 'items',
        type: 'MenuItem[]',
      },
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'orientation',
        type: 'MenuOrientation',
        values: ['vertical', 'horizontal'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'select'],
    slots: [],
  },
  {
    name: 'UPagination',
    package: '@uilo/kit-pagination',
    props: [
      {
        name: 'total',
        type: 'number',
      },
      {
        name: 'pageCount',
        type: 'number',
      },
      {
        name: 'pageSize',
        type: 'number',
      },
      {
        name: 'modelValue',
        type: 'number',
      },
      {
        name: 'pagerCount',
        type: 'number',
      },
      {
        name: 'siblingCount',
        type: 'number',
      },
      {
        name: 'layout',
        type: 'string',
      },
      {
        name: 'pageSizes',
        type: 'number[]',
      },
      {
        name: 'size',
        type: 'PaginationSize',
        values: ['sm', 'md'],
      },
      {
        name: 'variant',
        type: 'PaginationVariant',
        values: ['plain', 'text', 'background', 'outline'],
      },
      {
        name: 'shape',
        type: 'PaginationShape',
        values: ['rounded', 'circle'],
      },
      {
        name: 'simple',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hideOnSinglePage',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'prevText',
        type: 'string',
      },
      {
        name: 'nextText',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'prevLabel',
        type: 'string',
      },
      {
        name: 'nextLabel',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change', 'currentChange', 'update:pageSize', 'sizeChange'],
    slots: ['prev', 'next', 'default'],
  },
  {
    name: 'URouterLink',
    package: '@uilo/kit-router-link',
    props: [
      {
        name: 'to',
        type: 'RouteLocationRaw',
      },
      {
        name: 'href',
        type: 'string',
      },
      {
        name: 'replace',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'target',
        type: "'_self' | '_blank'",
        values: ['_self', '_blank'],
      },
      {
        name: 'rel',
        type: 'string',
      },
      {
        name: 'variant',
        type: 'LinkVariant',
      },
      {
        name: 'underline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'activeClass',
        type: 'string',
      },
      {
        name: 'exactActiveClass',
        type: 'string',
      },
      {
        name: 'ariaCurrentValue',
        type: "'page' | 'step' | 'location' | 'date' | 'time' | 'true'",
        values: ['page', 'step', 'location', 'date', 'time', 'true'],
      },
      {
        name: 'router',
        type: 'Router',
      },
      {
        name: 'openExternal',
        type: "(url: string, target?: '_self' | '_blank') => void",
        values: ['_self', '_blank'],
      },
      {
        name: 'custom',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: [],
    slots: ['default', 'sub-component-link-icon', 'sub-component-link-icon-right', 'custom'],
  },
  {
    name: 'USidebar',
    package: '@uilo/kit-sidebar',
    props: [
      {
        name: 'width',
        type: 'string',
      },
      {
        name: 'collapsed',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'toggleLabel',
        type: 'string',
      },
    ],
    events: ['update:collapsed'],
    slots: ['header', 'default', 'footer'],
  },
  {
    name: 'USteps',
    package: '@uilo/kit-steps',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UStep',
    package: '@uilo/kit-steps',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UActionSheet',
    package: '@uilo/kit-action-sheet',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'actions',
        type: 'ActionSheetAction[]',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'cancelText',
        type: 'string',
      },
      {
        name: 'closeOnSelect',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'lockScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'close', 'closed', 'select', 'cancel'],
    slots: ['default'],
  },
  {
    name: 'UDialog',
    package: '@uilo/kit-dialog',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'lockScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'trapFocus',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'close', 'closed'],
    slots: ['header', 'default', 'footer'],
  },
  {
    name: 'UDrawer',
    package: '@uilo/kit-drawer',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'side',
        type: "'left' | 'right'",
        values: ['left', 'right'],
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'lockScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'trapFocus',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'close', 'closed'],
    slots: ['header', 'default', 'footer'],
  },
  {
    name: 'UDropdown',
    package: '@uilo/kit-dropdown',
    props: [
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'items',
        type: 'DropdownItem[]',
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placement',
        type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'",
        values: ['bottom-start', 'bottom-end', 'top-start', 'top-end'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'manual',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'matchWidth',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'block',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'panelClass',
        type: 'string',
      },
      {
        name: 'panelId',
        type: 'string',
      },
      {
        name: 'contentRole',
        type: "'menu' | 'listbox'",
        values: ['menu', 'listbox'],
      },
      {
        name: 'ariaMultiselectable',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['update:open', 'select'],
    slots: ['default', 'content', 'item'],
  },
  {
    name: 'UImageViewer',
    package: '@uilo/kit-image-viewer',
    props: [
      {
        name: 'images',
        type: 'ViewerImage[]',
      },
      {
        name: 'index',
        type: 'number',
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'zoom',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'rotate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'indicators',
        type: 'ImageViewerIndicators',
        values: ['point', 'number', 'none'],
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['update:open', 'update:index', 'close', 'change'],
    slots: [],
  },
  {
    name: 'UPopover',
    package: '@uilo/kit-popover',
    props: [
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placement',
        type: 'Placement',
      },
      {
        name: 'trigger',
        type: 'PopoverTrigger',
        values: ['click', 'hover'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['update:open'],
    slots: ['default', 'content'],
  },
  {
    name: 'UPopup',
    package: '@uilo/kit-popup',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget | undefined',
      },
      {
        name: 'position',
        type: 'PopupPosition | undefined',
      },
      {
        name: 'size',
        type: 'PopupSize | undefined',
      },
      {
        name: 'width',
        type: 'string | number | undefined',
      },
      {
        name: 'mask',
        type: 'boolean | undefined',
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean | undefined',
      },
      {
        name: 'closeOnEscape',
        type: 'boolean | undefined',
      },
      {
        name: 'lockScroll',
        type: 'boolean | undefined',
      },
      {
        name: 'trapFocus',
        type: 'boolean | undefined',
      },
      {
        name: 'beforeClose',
        type: '(() => boolean | Promise<boolean>) | undefined',
      },
      {
        name: 'inline',
        type: 'boolean | undefined',
      },
      {
        name: 'label',
        type: 'string | undefined',
      },
      {
        name: 'labelledby',
        type: 'string | undefined',
      },
      {
        name: 'role',
        type: "'dialog' | 'alertdialog' | 'status' | 'presentation' | undefined",
        values: ['dialog', 'alertdialog', 'status', 'presentation'],
      },
      {
        name: 'ariaLive',
        type: "'off' | 'polite' | 'assertive' | undefined",
        values: ['off', 'polite', 'assertive'],
      },
      {
        name: 'panelClass',
        type: 'string | undefined',
      },
      {
        name: 'panelStyle',
        type: 'Record<string, string | number> | undefined',
      },
      {
        name: 'zIndex',
        type: 'number | string | undefined',
      },
    ],
    events: ['update:open', 'close', 'opened', 'closed'],
    slots: ['default'],
  },
  {
    name: 'UTooltip',
    package: '@uilo/kit-tooltip',
    props: [
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'content',
        type: 'string',
      },
      {
        name: 'placement',
        type: "'top' | 'bottom'",
        values: ['top', 'bottom'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default', 'content'],
  },
  {
    name: 'UCarousel',
    package: '@uilo/kit-carousel',
    props: [
      {
        name: 'items',
        type: 'CarouselItem[]',
      },
      {
        name: 'index',
        type: 'number',
      },
      {
        name: 'autoplay',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'interval',
        type: 'number',
      },
      {
        name: 'loop',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'indicators',
        type: 'CarouselIndicators',
        values: ['point', 'number', 'none'],
      },
      {
        name: 'arrows',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'pauseOnHover',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['update:index', 'change'],
    slots: ['item'],
  },
  {
    name: 'UCountdown',
    package: '@uilo/kit-countdown',
    props: [
      {
        name: 'target',
        type: 'number | Date | string',
      },
      {
        name: 'format',
        type: 'string',
      },
      {
        name: 'interval',
        type: 'number',
      },
      {
        name: 'autoStart',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['change', 'finish'],
    slots: ['default'],
  },
  {
    name: 'UDataGrid',
    package: '@uilo/kit-data-grid',
    props: [
      {
        name: 'columns',
        type: 'DataGridColumn[]',
      },
      {
        name: 'rows',
        type: 'DataGridRow[]',
      },
      {
        name: 'rowKey',
        type: 'string',
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
      },
    ],
    events: ['sort'],
    slots: ['empty'],
  },
  {
    name: 'UImage',
    package: '@uilo/kit-image',
    props: [
      {
        name: 'src',
        type: 'string',
      },
      {
        name: 'alt',
        type: 'string',
      },
      {
        name: 'fit',
        type: 'ImageFit',
        values: ['cover', 'contain', 'fill', 'none'],
      },
      {
        name: 'lazy',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'error',
        type: 'string',
      },
      {
        name: 'preview',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'width',
        type: 'number | string',
      },
      {
        name: 'height',
        type: 'number | string',
      },
    ],
    events: ['load', 'error', 'preview'],
    slots: ['placeholder', 'error'],
  },
  {
    name: 'UList',
    package: '@uilo/kit-list',
    props: [
      {
        name: 'items',
        type: 'ListItem[]',
      },
      {
        name: 'bordered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
      },
    ],
    events: ['select', 'click'],
    slots: ['item', 'prefix', 'suffix', 'value'],
  },
  {
    name: 'UTable',
    package: '@uilo/kit-table',
    props: [
      {
        name: 'columns',
        type: 'TableColumn[]',
      },
      {
        name: 'rows',
        type: 'TableRow[]',
      },
      {
        name: 'rowKey',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
      },
      {
        name: 'striped',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'bordered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'emptyText',
        type: 'string',
      },
    ],
    events: [],
    slots: ['cell', 'empty'],
  },
  {
    name: 'UTree',
    package: '@uilo/kit-tree',
    props: [
      {
        name: 'nodes',
        type: 'TreeNode[]',
      },
      {
        name: 'expandedKeys',
        type: 'string[]',
      },
      {
        name: 'selectedKey',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['update:expandedKeys', 'select'],
    slots: [],
  },
  {
    name: 'UiloConfigProvider',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
];

export const functions: { name: string; package: string }[] = [
  {
    name: 'showToast',
    package: '@uilo/kit-toast',
  },
  {
    name: 'openDialog',
    package: '@uilo/kit-dialog',
  },
  {
    name: 'alert',
    package: '@uilo/kit-dialog',
  },
  {
    name: 'confirm',
    package: '@uilo/kit-dialog',
  },
  {
    name: 'useUiloConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'useUiloLocale',
    package: '@uilo/kit-config',
  },
  {
    name: 'useComponentSize',
    package: '@uilo/kit-config',
  },
  {
    name: 'setDefaultOverlayContainer',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'getDefaultOverlayContainer',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'resolveOverlayContainer',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'getOverlayContainer',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'releaseOverlayContainer',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'getOverlayRoot',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useAnchorStyle',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useDismiss',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useControllableState',
    package: '@uilo/kit-use-controllable-state',
  },
  {
    name: 'useId',
    package: '@uilo/kit-use-id',
  },
];

export const packages: string[] = [
  '@uilo/kit-action-sheet',
  '@uilo/kit-alert',
  '@uilo/kit-app-shell',
  '@uilo/kit-aspect-ratio',
  '@uilo/kit-async-content',
  '@uilo/kit-avatar',
  '@uilo/kit-badge',
  '@uilo/kit-breadcrumb',
  '@uilo/kit-button',
  '@uilo/kit-button-group',
  '@uilo/kit-card',
  '@uilo/kit-carousel',
  '@uilo/kit-checkbox',
  '@uilo/kit-config',
  '@uilo/kit-countdown',
  '@uilo/kit-data-grid',
  '@uilo/kit-dialog',
  '@uilo/kit-divider',
  '@uilo/kit-drawer',
  '@uilo/kit-dropdown',
  '@uilo/kit-form',
  '@uilo/kit-form-field',
  '@uilo/kit-grid',
  '@uilo/kit-icon',
  '@uilo/kit-image',
  '@uilo/kit-image-viewer',
  '@uilo/kit-input',
  '@uilo/kit-input-number',
  '@uilo/kit-label',
  '@uilo/kit-link',
  '@uilo/kit-list',
  '@uilo/kit-loading-block',
  '@uilo/kit-loading-overlay',
  '@uilo/kit-menu',
  '@uilo/kit-overlay',
  '@uilo/kit-pagination',
  '@uilo/kit-popover',
  '@uilo/kit-popup',
  '@uilo/kit-progress',
  '@uilo/kit-radio',
  '@uilo/kit-radio-group',
  '@uilo/kit-result',
  '@uilo/kit-router-link',
  '@uilo/kit-select',
  '@uilo/kit-sidebar',
  '@uilo/kit-skeleton',
  '@uilo/kit-slider',
  '@uilo/kit-spinner',
  '@uilo/kit-splitter',
  '@uilo/kit-stack',
  '@uilo/kit-steps',
  '@uilo/kit-sticky',
  '@uilo/kit-switch',
  '@uilo/kit-table',
  '@uilo/kit-tabs',
  '@uilo/kit-textarea',
  '@uilo/kit-toast',
  '@uilo/kit-tokens',
  '@uilo/kit-toolbar',
  '@uilo/kit-tooltip',
  '@uilo/kit-tree',
  '@uilo/kit-upload',
  '@uilo/kit-use-controllable-state',
  '@uilo/kit-use-id',
];

export const vueApis: string[] = [
  'ref',
  'reactive',
  'computed',
  'watch',
  'watchEffect',
  'onMounted',
  'onBeforeUnmount',
  'nextTick',
  'provide',
  'inject',
  'defineProps',
  'defineEmits',
  'withDefaults',
];
