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

export interface PackageMeta {
  package: string;
  category: string;
  dir: string;
  slug: string;
  kind: 'component' | 'library';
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
        name: 'srcset',
        type: 'string',
      },
      {
        name: 'sizes',
        type: 'string',
      },
      {
        name: 'draggable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'crossOrigin',
        type: "'anonymous' | 'use-credentials' | ''",
        values: ['anonymous', 'use-credentials'],
      },
      {
        name: 'loading',
        type: "'eager' | 'lazy'",
        values: ['eager', 'lazy'],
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
        values: ['sm', 'md', 'lg'],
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
    events: ['error'],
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
      {
        name: 'title',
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
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'variant',
        type: 'ButtonGroupVariant',
        values: ['primary', 'secondary', 'ghost', 'danger'],
      },
      {
        name: 'block',
        type: 'boolean',
        values: ['true', 'false'],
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
        values: ['sm', 'md', 'lg'],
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
      {
        name: 'color',
        type: 'string',
      },
      {
        name: 'strokeWidth',
        type: 'number | string',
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
        name: 'to',
        type: 'RouteLocationRaw',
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
        name: 'variant',
        type: 'LinkVariant',
        values: ['primary', 'muted', 'success', 'warning', 'info', 'danger'],
      },
      {
        name: 'underline',
        type: "boolean | 'always' | 'hover' | 'never'",
        values: ['true', 'false', 'always', 'hover', 'never'],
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
        type: "'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false'",
        values: ['page', 'step', 'location', 'date', 'time', 'true', 'false'],
      },
      {
        name: 'beforeNavigate',
        type: '( to: RouteLocationRaw | undefined, event?: MouseEvent, ) => boolean | Promise<boolean>',
      },
      {
        name: 'custom',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['click'],
    slots: ['default', 'icon', 'icon-right', 'custom'],
  },
  {
    name: 'UTag',
    package: '@uilo/kit-tag',
    props: [
      {
        name: 'variant',
        type: 'TagVariant',
        values: ['neutral', 'brand', 'info', 'success', 'warning', 'danger'],
      },
      {
        name: 'size',
        type: 'TagSize',
        values: ['sm', 'md'],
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
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'round',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'bordered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clickable',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['click', 'close'],
    slots: ['default', 'icon'],
  },
  {
    name: 'UTypography',
    package: '@uilo/kit-typography',
    props: [
      {
        name: 'as',
        type: 'TypographyTag',
        values: [
          'p',
          'span',
          'div',
          'h1',
          'h2',
          'h3',
          'h4',
          'h5',
          'h6',
          'strong',
          'em',
          'small',
          'code',
          'pre',
          'blockquote',
        ],
      },
      {
        name: 'variant',
        type: 'TypographyVariant',
        values: ['display', 'h1', 'h2', 'h3', 'body', 'caption', 'code'],
      },
      {
        name: 'tone',
        type: 'TypographyTone',
        values: [
          'primary',
          'secondary',
          'muted',
          'inverse',
          'brand',
          'success',
          'warning',
          'danger',
        ],
      },
      {
        name: 'weight',
        type: 'TypographyWeight',
        values: ['regular', 'medium', 'semibold'],
      },
      {
        name: 'truncate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clamp',
        type: 'number',
      },
      {
        name: 'align',
        type: 'TypographyAlign',
        values: ['start', 'center', 'end'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAutoComplete',
    package: '@uilo/kit-auto-complete',
    props: [
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'options',
        type: 'AutoCompleteOption[]',
      },
      {
        name: 'fetchSuggestions',
        type: '(query: string) => AutoCompleteOption[] | Promise<AutoCompleteOption[]>',
      },
      {
        name: 'debounce',
        type: 'number',
      },
      {
        name: 'minLength',
        type: 'number',
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'triggerOnFocus',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectWhenUnmatched',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'highlightFirstItem',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loopNavigation',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hideLoading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'allowFreeInput',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxSuggestions',
        type: 'number',
      },
      {
        name: 'filterOption',
        type: 'boolean | AutoCompleteFilter',
        values: ['true', 'false'],
      },
      {
        name: 'caseSensitive',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placement',
        type: "PopoverProps['placement']",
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
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'inline' | 'sheet'",
        values: ['auto', 'popover', 'inline', 'sheet'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'search', 'select', 'focus', 'blur'],
    slots: [
      'prepend',
      'prefix',
      'suffix',
      'append',
      'option',
      'empty',
      'loading',
      'sub-component-input-prepend',
      'sub-component-input-prefix',
      'sub-component-input-suffix',
      'sub-component-input-append',
    ],
  },
  {
    name: 'UCalendar',
    package: '@uilo/kit-calendar',
    props: [
      {
        name: 'modelValue',
        type: 'CalendarModelValue',
      },
      {
        name: 'mode',
        type: 'CalendarMode',
        values: ['single', 'range'],
      },
      {
        name: 'month',
        type: 'Date | string | null',
      },
      {
        name: 'min',
        type: 'Date | string | null',
      },
      {
        name: 'max',
        type: 'Date | string | null',
      },
      {
        name: 'disabledDate',
        type: '(date: Date) => boolean',
      },
      {
        name: 'firstDayOfWeek',
        type: '0 | 1 | 2 | 3 | 4 | 5 | 6',
        values: ['0', '1', '2', '3', '4', '5', '6'],
      },
      {
        name: 'showWeekNumbers',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showToday',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'todayLabel',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change', 'panelChange'],
    slots: ['cell'],
  },
  {
    name: 'UCascader',
    package: '@uilo/kit-cascader',
    props: [
      {
        name: 'modelValue',
        type: 'CascaderValue | CascaderValue[]',
      },
      {
        name: 'options',
        type: 'CascaderOption[]',
      },
      {
        name: 'multiple',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'searchable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'changeOnSelect',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'expandTrigger',
        type: 'CascaderExpandTrigger',
        values: ['click', 'hover'],
      },
      {
        name: 'fieldNames',
        type: 'CascaderFieldNames',
      },
      {
        name: 'lazy',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loadData',
        type: '(option: CascaderOption) => Promise<CascaderOption[]> | CascaderOption[]',
      },
      {
        name: 'filterMethod',
        type: '(query: string, option: CascaderOption, path: CascaderOption[]) => boolean',
      },
      {
        name: 'separator',
        type: 'string',
      },
      {
        name: 'showCheckedStrategy',
        type: 'CascaderCheckedStrategy',
        values: ['all', 'parent', 'child'],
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
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'needConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'showPath',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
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
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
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
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: [
      'update:modelValue',
      'change',
      'search',
      'expand',
      'focus',
      'blur',
      'visibleChange',
      'removeTag',
    ],
    slots: [
      'prefix',
      'suffix',
      'option',
      'empty',
      'sub-component-popover-title',
      'sub-component-drawer-header',
    ],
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
        name: 'defaultChecked',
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
      {
        name: 'value',
        type: 'string',
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['default'],
  },
  {
    name: 'UCheckboxGroup',
    package: '@uilo/kit-checkbox-group',
    props: [
      {
        name: 'modelValue',
        type: 'CheckboxValue[]',
      },
      {
        name: 'defaultValue',
        type: 'CheckboxValue[]',
      },
      {
        name: 'options',
        type: 'CheckboxOption[]',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'direction',
        type: 'CheckboxGroupDirection',
        values: ['horizontal', 'vertical'],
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
        name: 'name',
        type: 'string',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'selectAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectAllLabel',
        type: 'string',
      },
      {
        name: 'size',
        type: 'CheckboxGroupSize',
        values: ['sm', 'md', 'lg'],
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['default'],
  },
  {
    name: 'UColorPicker',
    package: '@uilo/kit-color-picker',
    props: [
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'defaultValue',
        type: 'string',
      },
      {
        name: 'size',
        type: 'ColorPickerSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showValue',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'presets',
        type: 'string[]',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'placement',
        type: 'Placement',
        values: ['top', 'bottom', 'left', 'right'],
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'UDatePicker',
    package: '@uilo/kit-date-picker',
    props: [
      {
        name: 'modelValue',
        type: 'DatePickerModelValue',
      },
      {
        name: 'type',
        type: 'DatePickerType',
        values: ['date', 'month', 'year', 'quarter'],
      },
      {
        name: 'range',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'singlePanel',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'format',
        type: 'string',
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'min',
        type: 'Date | string | null',
      },
      {
        name: 'max',
        type: 'Date | string | null',
      },
      {
        name: 'disabledDate',
        type: '(date: Date) => boolean',
      },
      {
        name: 'firstDayOfWeek',
        type: '0 | 1',
        values: ['0', '1'],
      },
      {
        name: 'showWeekNumbers',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'editable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'shortcuts',
        type: 'DatePickerShortcut[]',
      },
      {
        name: 'showToday',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'todayLabel',
        type: 'string',
      },
      {
        name: 'needConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxRange',
        type: 'number',
      },
      {
        name: 'rangeStartLabel',
        type: 'string',
      },
      {
        name: 'rangeEndLabel',
        type: 'string',
      },
      {
        name: 'rangeHint',
        type: 'string',
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'placement',
        type: "'bottom' | 'top'",
        values: ['bottom', 'top'],
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'clear', 'visibleChange', 'panelChange'],
    slots: ['sub-component-popover-title', 'sub-component-calendar-cell'],
  },
  {
    name: 'UDateTimePicker',
    package: '@uilo/kit-date-time-picker',
    props: [
      {
        name: 'modelValue',
        type: 'DateTimePickerModelValue',
      },
      {
        name: 'format',
        type: 'string',
      },
      {
        name: 'min',
        type: 'Date | string | null',
      },
      {
        name: 'max',
        type: 'Date | string | null',
      },
      {
        name: 'minTime',
        type: 'string | null',
      },
      {
        name: 'maxTime',
        type: 'string | null',
      },
      {
        name: 'step',
        type: 'number',
      },
      {
        name: 'hourStep',
        type: 'number',
      },
      {
        name: 'secondStep',
        type: 'number',
      },
      {
        name: 'defaultTime',
        type: 'string | null',
      },
      {
        name: 'changeOnScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hideDisabledOptions',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabledHours',
        type: '() => number[]',
      },
      {
        name: 'disabledMinutes',
        type: '(hour: number) => number[]',
      },
      {
        name: 'disabledSeconds',
        type: '(hour: number, minute: number) => number[]',
      },
      {
        name: 'disabledDate',
        type: '(date: Date) => boolean',
      },
      {
        name: 'firstDayOfWeek',
        type: '0 | 1',
        values: ['0', '1'],
      },
      {
        name: 'showWeekNumbers',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showToday',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'todayLabel',
        type: 'string',
      },
      {
        name: 'showNow',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'nowLabel',
        type: 'string',
      },
      {
        name: 'needConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'label',
        type: 'string',
      },
      {
        name: 'dateLabel',
        type: 'string',
      },
      {
        name: 'timeLabel',
        type: 'string',
      },
      {
        name: 'hourLabel',
        type: 'string',
      },
      {
        name: 'minuteLabel',
        type: 'string',
      },
      {
        name: 'secondLabel',
        type: 'string',
      },
      {
        name: 'mobileLayout',
        type: "'auto' | 'stacked' | 'tabs'",
        values: ['auto', 'stacked', 'tabs'],
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'placement',
        type: "'bottom' | 'top'",
        values: ['bottom', 'top'],
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'clear', 'visibleChange'],
    slots: [],
  },
  {
    name: 'UForm',
    package: '@uilo/kit-form',
    props: [
      {
        name: 'labelPosition',
        type: 'FormLabelPosition',
        values: ['top', 'left', 'inline'],
      },
      {
        name: 'labelWidth',
        type: 'string | number',
      },
      {
        name: 'labelAlign',
        type: 'FormLabelAlign',
        values: ['left', 'right'],
      },
      {
        name: 'novalidate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'autocomplete',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
    ],
    events: ['submit', 'reset', 'invalid'],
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
        name: 'labelSuffix',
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
        name: 'requiredMark',
        type: 'string',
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
        values: ['top', 'left', 'inline'],
      },
      {
        name: 'labelAlign',
        type: 'FormLabelAlign',
        values: ['left', 'right'],
      },
      {
        name: 'labelWidth',
        type: 'string | number',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'showCount',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxlength',
        type: 'number',
      },
      {
        name: 'minlength',
        type: 'number',
      },
      {
        name: 'pattern',
        type: 'string',
      },
      {
        name: 'inputmode',
        type: "'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'",
        values: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'],
      },
      {
        name: 'required',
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
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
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
        name: 'align',
        type: "'start' | 'center' | 'end'",
        values: ['start', 'center', 'end'],
      },
      {
        name: 'inputmode',
        type: "'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'",
        values: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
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
    slots: ['prefix', 'suffix'],
  },
  {
    name: 'UInputOtp',
    package: '@uilo/kit-input-otp',
    props: [
      {
        name: 'length',
        type: 'number',
      },
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'type',
        type: "'numeric' | 'text'",
        values: ['numeric', 'text'],
      },
      {
        name: 'pattern',
        type: 'RegExp',
      },
      {
        name: 'inputMode',
        type: 'InputOtpInputMode',
        values: ['numeric', 'text', 'tel', 'decimal'],
      },
      {
        name: 'mask',
        type: 'boolean | string',
        values: ['true', 'false'],
      },
      {
        name: 'formatter',
        type: '(char: string, index: number) => string',
      },
      {
        name: 'autoComplete',
        type: 'string',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'separator',
        type: 'string',
      },
      {
        name: 'separatorIndex',
        type: 'number | number[]',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'autoFocus',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'InputOtpSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'status',
        type: 'InputOtpStatus',
        values: ['default', 'error', 'warning'],
      },
      {
        name: 'autoSubmit',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'cellLabel',
        type: 'string | ((index: number, total: number) => string)',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change', 'input', 'complete', 'focus', 'blur'],
    slots: [],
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
        name: 'labelSuffix',
        type: 'string',
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'requiredMark',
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
        name: 'id',
        type: 'string',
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
    name: 'UMentions',
    package: '@uilo/kit-mentions',
    props: [
      {
        name: 'modelValue',
        type: 'string',
      },
      {
        name: 'options',
        type: 'MentionsOption[]',
      },
      {
        name: 'trigger',
        type: 'string',
      },
      {
        name: 'prefix',
        type: 'string | string[]',
      },
      {
        name: 'split',
        type: 'string',
      },
      {
        name: 'whole',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterOption',
        type: '(query: string, option: MentionsOption) => boolean',
      },
      {
        name: 'validateSearch',
        type: '(query: string, split: string) => boolean',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'rows',
        type: 'number',
      },
      {
        name: 'maxlength',
        type: 'number',
      },
      {
        name: 'placeholder',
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
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'inline' | 'sheet'",
        values: ['auto', 'popover', 'inline', 'sheet'],
      },
      {
        name: 'placement',
        type: "PopoverProps['placement']",
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'search', 'select', 'focus', 'blur'],
    slots: ['option', 'empty', 'loading'],
  },
  {
    name: 'URadio',
    package: '@uilo/kit-radio',
    props: [
      {
        name: 'modelValue',
        type: 'RadioValue',
        values: ['true', 'false'],
      },
      {
        name: 'defaultChecked',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'value',
        type: 'RadioValue',
        values: ['true', 'false'],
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
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'variant',
        type: "'default' | 'button'",
        values: ['default', 'button'],
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['default'],
  },
  {
    name: 'URadioGroup',
    package: '@uilo/kit-radio-group',
    props: [
      {
        name: 'modelValue',
        type: 'RadioGroupValue',
        values: ['true', 'false'],
      },
      {
        name: 'defaultValue',
        type: 'RadioGroupValue',
        values: ['true', 'false'],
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
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'variant',
        type: "'default' | 'button'",
        values: ['default', 'button'],
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['option'],
  },
  {
    name: 'URate',
    package: '@uilo/kit-rate',
    props: [
      {
        name: 'modelValue',
        type: 'number',
      },
      {
        name: 'defaultValue',
        type: 'number',
      },
      {
        name: 'max',
        type: 'number',
      },
      {
        name: 'allowHalf',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'RateSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'showValue',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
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
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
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
        type: 'SliderValue',
      },
      {
        name: 'range',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'formatValue',
        type: '(value: number) => string',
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
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'rangeStartLabel',
        type: 'string',
      },
      {
        name: 'rangeEndLabel',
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
        name: 'defaultChecked',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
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
        name: 'readonly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'beforeChange',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'name',
        type: 'string',
      },
      {
        name: 'value',
        type: 'string',
      },
      {
        name: 'required',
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
        name: 'autosize',
        type: 'boolean | AutosizeOptions',
        values: ['true', 'false'],
      },
      {
        name: 'showCount',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'TextareaSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'maxlength',
        type: 'number',
      },
      {
        name: 'minlength',
        type: 'number',
      },
      {
        name: 'required',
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
        name: 'spellcheck',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'wrap',
        type: "'hard' | 'soft'",
        values: ['hard', 'soft'],
      },
      {
        name: 'inputmode',
        type: "'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'",
        values: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'],
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'input', 'change', 'focus', 'blur'],
    slots: ['suffix'],
  },
  {
    name: 'UTimePicker',
    package: '@uilo/kit-time-picker',
    props: [
      {
        name: 'modelValue',
        type: 'TimePickerModelValue',
      },
      {
        name: 'format',
        type: 'string',
      },
      {
        name: 'step',
        type: 'number',
      },
      {
        name: 'hourStep',
        type: 'number',
      },
      {
        name: 'secondStep',
        type: 'number',
      },
      {
        name: 'defaultTime',
        type: 'string | null',
      },
      {
        name: 'changeOnScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hideDisabledOptions',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabledHours',
        type: '() => number[]',
      },
      {
        name: 'disabledMinutes',
        type: '(hour: number) => number[]',
      },
      {
        name: 'disabledSeconds',
        type: '(hour: number, minute: number) => number[]',
      },
      {
        name: 'showNow',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'nowLabel',
        type: 'string',
      },
      {
        name: 'needConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'stepHint',
        type: 'string',
      },
      {
        name: 'min',
        type: 'string | null',
      },
      {
        name: 'max',
        type: 'string | null',
      },
      {
        name: 'range',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'label',
        type: 'string',
      },
      {
        name: 'startLabel',
        type: 'string',
      },
      {
        name: 'endLabel',
        type: 'string',
      },
      {
        name: 'hourLabel',
        type: 'string',
      },
      {
        name: 'minuteLabel',
        type: 'string',
      },
      {
        name: 'secondLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
      {
        name: 'placement',
        type: "'bottom' | 'top'",
        values: ['bottom', 'top'],
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'clear', 'visibleChange'],
    slots: [],
  },
  {
    name: 'UTimeColumns',
    package: '@uilo/kit-time-picker',
    props: [
      {
        name: 'modelValue',
        type: 'string | null',
      },
      {
        name: 'format',
        type: 'string',
      },
      {
        name: 'step',
        type: 'number',
      },
      {
        name: 'hourStep',
        type: 'number',
      },
      {
        name: 'secondStep',
        type: 'number',
      },
      {
        name: 'defaultValue',
        type: 'string | null',
      },
      {
        name: 'changeOnScroll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hideDisabledOptions',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabledHours',
        type: '() => number[]',
      },
      {
        name: 'disabledMinutes',
        type: '(hour: number) => number[]',
      },
      {
        name: 'disabledSeconds',
        type: '(hour: number, minute: number) => number[]',
      },
      {
        name: 'min',
        type: 'string | null',
      },
      {
        name: 'max',
        type: 'string | null',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'hourLabel',
        type: 'string',
      },
      {
        name: 'minuteLabel',
        type: 'string',
      },
      {
        name: 'secondLabel',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: [],
  },
  {
    name: 'UTransfer',
    package: '@uilo/kit-transfer',
    props: [
      {
        name: 'modelValue',
        type: 'TransferKey[]',
      },
      {
        name: 'dataSource',
        type: 'TransferItem[]',
      },
      {
        name: 'titles',
        type: '[string, string]',
      },
      {
        name: 'searchable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'searchPlaceholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterMethod',
        type: '(query: string, item: TransferItem, side: TransferSide) => boolean',
      },
      {
        name: 'status',
        type: 'TransferStatus',
        values: ['default', 'error', 'warning'],
      },
      {
        name: 'showSelectAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'oneWay',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'targetOrder',
        type: 'TransferTargetOrder',
        values: ['original', 'push', 'unshift'],
      },
      {
        name: 'mobileBar',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'confirmable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'size',
        type: 'TransferSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'listHeight',
        type: 'number | string',
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'search', 'selectChange', 'move', 'confirm'],
    slots: [
      'item',
      'empty',
      'footer',
      'sub-component-checkbox-default',
      'sub-component-input-prefix',
      'sub-component-input-suffix',
      'sub-component-button-icon',
      'sub-component-icon-default',
    ],
  },
  {
    name: 'UTreeSelect',
    package: '@uilo/kit-tree-select',
    props: [
      {
        name: 'modelValue',
        type: 'string | string[]',
      },
      {
        name: 'nodes',
        type: 'TreeSelectInputNode[]',
      },
      {
        name: 'fieldNames',
        type: 'TreeSelectFieldNames',
      },
      {
        name: 'multiple',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'checkable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'checkStrictly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showCheckedStrategy',
        type: "'all' | 'parent' | 'child'",
        values: ['all', 'parent', 'child'],
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'readOnly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'invalid',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'clearable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'searchable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filterMethod',
        type: '(query: string, node: TreeSelectNode) => boolean',
      },
      {
        name: 'maxTagCount',
        type: 'number',
      },
      {
        name: 'collapseTags',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'showPath',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'pathSeparator',
        type: 'string',
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'noMatchText',
        type: 'string',
      },
      {
        name: 'defaultExpandAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'defaultExpandedKeys',
        type: 'string[]',
      },
      {
        name: 'expandedKeys',
        type: 'string[]',
      },
      {
        name: 'mobileMode',
        type: "'auto' | 'popover' | 'sheet'",
        values: ['auto', 'popover', 'sheet'],
      },
      {
        name: 'mobileLayout',
        type: "'auto' | 'tree' | 'drill' | 'columns'",
        values: ['auto', 'tree', 'drill', 'columns'],
      },
      {
        name: 'treeMode',
        type: "'auto' | 'tree' | 'drill'",
        values: ['auto', 'tree', 'drill'],
      },
      {
        name: 'needConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'defaultOpen',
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
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: [
      'update:modelValue',
      'change',
      'select',
      'update:expandedKeys',
      'expand',
      'check-change',
      'search',
      'clear',
      'removeTag',
      'visibleChange',
      'update:open',
      'focus',
      'blur',
    ],
    slots: [
      'node',
      'prefix',
      'suffix',
      'empty',
      'footer',
      'tag',
      'maxTagPlaceholder',
      'loading',
      'sub-component-popover-title',
      'sub-component-drawer-header',
    ],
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
      {
        name: 'showFileList',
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
        name: 'capture',
        type: "boolean | 'user' | 'environment'",
        values: ['true', 'false', 'user', 'environment'],
      },
      {
        name: 'required',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
      {
        name: 'ariaLabelledby',
        type: 'string',
      },
      {
        name: 'ariaDescribedby',
        type: 'string',
      },
    ],
    events: ['select', 'remove', 'exceed', 'change', 'update:fileList', 'upload', 'preview'],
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
        name: 'description',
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
      {
        name: 'showIcon',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'center',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'banner',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'filled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeText',
        type: 'string',
      },
      {
        name: 'role',
        type: "'alert' | 'status'",
        values: ['alert', 'status'],
      },
    ],
    events: ['close'],
    slots: ['default', 'title', 'description', 'icon', 'close-icon', 'action'],
  },
  {
    name: 'UAsyncContent',
    package: '@uilo/kit-async-content',
    props: [
      {
        name: 'action',
        type: '() => Promise<T>',
      },
      {
        name: 'mode',
        type: 'AsyncContentMode',
        values: ['page', 'block'],
      },
      {
        name: 'errorTitle',
        type: 'string',
      },
      {
        name: 'errorText',
        type: 'string',
      },
      {
        name: 'errorButtonText',
        type: 'string',
      },
      {
        name: 'errorImage',
        type: 'string',
      },
      {
        name: 'delay',
        type: 'number',
      },
      {
        name: 'autoLoad',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'refreshOnActivated',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['success', 'error', 'retry'],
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
      {
        name: 'delay',
        type: 'number',
      },
      {
        name: 'minDuration',
        type: 'number',
      },
      {
        name: 'background',
        type: 'string',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['update:open', 'closed'],
    slots: ['spinner'],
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
        name: 'label',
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
        name: 'format',
        type: '(percent: number) => string',
      },
      {
        name: 'indeterminate',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'striped',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'stripedFlow',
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
        values: ['empty', 'info', 'warning', 'error', 'success', 'loading'],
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
        type: 'string | number',
      },
      {
        name: 'height',
        type: 'string | number',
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
        name: 'showIcon',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'plain',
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
    slots: ['default', 'icon'],
  },
  {
    name: 'UAppShell',
    package: '@uilo/kit-app-shell',
    props: [
      {
        name: 'direction',
        type: "AppShellDirection | 'auto'",
        values: ['horizontal', 'vertical', 'auto'],
      },
      {
        name: 'hasSider',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppHeader',
    package: '@uilo/kit-app-shell',
    props: [
      {
        name: 'height',
        type: 'string',
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppAside',
    package: '@uilo/kit-app-shell',
    props: [
      {
        name: 'width',
        type: 'string',
      },
      {
        name: 'collapsedWidth',
        type: 'string',
      },
      {
        name: 'collapsed',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'collapsible',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'toggleLabel',
        type: 'string',
      },
      {
        name: 'togglePlacement',
        type: 'AppAsideTogglePlacement',
        values: ['edge', 'header', 'footer', 'none'],
      },
      {
        name: 'collapsedLabel',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'mobileMode',
        type: "'inline' | 'overlay'",
        values: ['inline', 'overlay'],
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: ['update:collapsed'],
    slots: ['default', 'header', 'footer', 'icon', 'toggle'],
  },
  {
    name: 'UAppMain',
    package: '@uilo/kit-app-shell',
    props: [
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAppFooter',
    package: '@uilo/kit-app-shell',
    props: [
      {
        name: 'height',
        type: 'string',
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UAspectRatio',
    package: '@uilo/kit-aspect-ratio',
    props: [
      {
        name: 'ratio',
        type: 'number',
      },
      {
        name: 'tag',
        type: 'string',
      },
      {
        name: 'fit',
        type: "'cover' | 'contain' | 'fill' | 'none'",
        values: ['cover', 'contain', 'fill', 'none'],
      },
    ],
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
      {
        name: 'hoverable',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['cover', 'header', 'extra', 'default', 'footer'],
  },
  {
    name: 'UCollapse',
    package: '@uilo/kit-collapse',
    props: [
      {
        name: 'modelValue',
        type: 'CollapseName[]',
      },
      {
        name: 'defaultValue',
        type: 'CollapseName[]',
      },
      {
        name: 'accordion',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'bordered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['default'],
  },
  {
    name: 'UCollapseItem',
    package: '@uilo/kit-collapse',
    props: [
      {
        name: 'name',
        type: 'string | number',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default', 'title', 'extra'],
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
      {
        name: 'variant',
        type: "'solid' | 'dashed' | 'dotted'",
        values: ['solid', 'dashed', 'dotted'],
      },
      {
        name: 'textAlign',
        type: "'start' | 'center' | 'end'",
        values: ['start', 'center', 'end'],
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UGrid',
    package: '@uilo/kit-grid',
    props: [
      {
        name: 'gutter',
        type: 'number | [horizontal: number, vertical: number]',
      },
      {
        name: 'justify',
        type: 'GridJustify',
        values: ['start', 'center', 'end', 'space-around', 'space-between', 'space-evenly'],
      },
      {
        name: 'align',
        type: 'GridAlign',
        values: ['top', 'middle', 'bottom'],
      },
      {
        name: 'wrap',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UGridCol',
    package: '@uilo/kit-grid',
    props: [
      {
        name: 'span',
        type: 'number',
      },
      {
        name: 'offset',
        type: 'number',
      },
      {
        name: 'push',
        type: 'number',
      },
      {
        name: 'pull',
        type: 'number',
      },
      {
        name: 'order',
        type: 'number',
      },
      {
        name: 'xs',
        type: 'GridResponsiveValue',
      },
      {
        name: 'sm',
        type: 'GridResponsiveValue',
      },
      {
        name: 'md',
        type: 'GridResponsiveValue',
      },
      {
        name: 'lg',
        type: 'GridResponsiveValue',
      },
      {
        name: 'xl',
        type: 'GridResponsiveValue',
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'USplitter',
    package: '@uilo/kit-splitter',
    props: [
      {
        name: 'direction',
        type: 'SplitterDirection',
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: ['resize'],
    slots: ['default'],
  },
  {
    name: 'USplitterPanel',
    package: '@uilo/kit-splitter',
    props: [
      {
        name: 'size',
        type: 'number | string',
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
        name: 'resizable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tag',
        type: 'string',
      },
    ],
    events: [],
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
        type: 'StackGap | number',
        values: ['none', 'sm', 'md', 'lg'],
      },
      {
        name: 'align',
        type: 'StackAlign',
        values: ['start', 'center', 'end', 'stretch', 'baseline'],
      },
      {
        name: 'justify',
        type: 'StackJustify',
        values: ['start', 'center', 'end', 'between', 'around', 'evenly'],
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
        name: 'centered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'tabGap',
        type: 'number | string',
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
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:modelValue', 'change', 'scroll', 'show-all-change'],
    slots: ['default', 'line', 'icon', 'show-all', 'actions'],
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
      {
        name: 'stickyOffset',
        type: 'number | string',
      },
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        values: ['horizontal', 'vertical'],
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
    slots: ['item', 'icon', 'separator'],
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
      {
        name: 'collapsed',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'align',
        type: "'start' | 'center' | 'end'",
        values: ['start', 'center', 'end'],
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
    name: 'USegmented',
    package: '@uilo/kit-segmented',
    props: [
      {
        name: 'modelValue',
        type: 'SegmentedValue',
      },
      {
        name: 'defaultValue',
        type: 'SegmentedValue',
      },
      {
        name: 'options',
        type: 'SegmentedOption[]',
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'SegmentedSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'block',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'ariaLabel',
        type: 'string',
      },
    ],
    events: ['update:modelValue', 'change'],
    slots: ['option'],
  },
  {
    name: 'USteps',
    package: '@uilo/kit-steps',
    props: [
      {
        name: 'active',
        type: 'number',
      },
      {
        name: 'direction',
        type: 'StepDirection',
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'status',
        type: 'StepStatus',
        values: ['wait', 'process', 'finish', 'error'],
      },
      {
        name: 'clickable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'labelPlacement',
        type: 'StepLabelPlacement',
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
      },
    ],
    events: ['select'],
    slots: ['default'],
  },
  {
    name: 'UStep',
    package: '@uilo/kit-steps',
    props: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'description',
        type: 'string',
      },
      {
        name: 'status',
        type: 'StepStatus',
        values: ['wait', 'process', 'finish', 'error'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['select'],
    slots: ['icon', 'default'],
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
        name: 'width',
        type: 'number | string',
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
        type: 'DrawerSide',
        values: ['left', 'right', 'top', 'bottom'],
      },
      {
        name: 'size',
        type: 'DrawerSizePreset | number | string',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'modal',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'withHeader',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'zIndex',
        type: 'number | string',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'bodyClass',
        type: 'string',
      },
      {
        name: 'padded',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'open', 'opened', 'close', 'closed'],
    slots: ['header', 'default', 'footer'],
  },
  {
    name: 'UDrawerActions',
    package: '@uilo/kit-drawer',
    props: [
      {
        name: 'cancelText',
        type: 'string',
      },
      {
        name: 'confirmText',
        type: 'string',
      },
      {
        name: 'showConfirm',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'confirmDisabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'cancelDisabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['cancel', 'confirm'],
    slots: [],
  },
  {
    name: 'UDrawerMobile',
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
        name: 'size',
        type: 'DrawerSizePreset | number | string',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'modal',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'withHeader',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'zIndex',
        type: 'number | string',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'bodyClass',
        type: 'string',
      },
      {
        name: 'padded',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
      {
        name: 'side',
        type: "'bottom'",
        values: ['bottom'],
      },
    ],
    events: ['update:open', 'open', 'opened', 'close', 'closed'],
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
        name: 'adaptive',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'dock',
        type: "'bottom'",
        values: ['bottom'],
      },
      {
        name: 'lockScroll',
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
      {
        name: 'closeOnSelect',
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
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'wheel',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'focusTrap',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'minScale',
        type: 'number',
      },
      {
        name: 'maxScale',
        type: 'number',
      },
      {
        name: 'zoomStep',
        type: 'number',
      },
      {
        name: 'subComponents',
        type: 'SubComponents',
      },
    ],
    events: ['update:open', 'update:index', 'close', 'change'],
    slots: [],
  },
  {
    name: 'UPopconfirm',
    package: '@uilo/kit-popconfirm',
    props: [
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'defaultOpen',
        type: 'boolean',
        values: ['true', 'false'],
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
        name: 'confirmText',
        type: 'string',
      },
      {
        name: 'cancelText',
        type: 'string',
      },
      {
        name: 'variant',
        type: 'PopconfirmVariant',
        values: ['default', 'danger'],
      },
      {
        name: 'icon',
        type: 'PopconfirmIcon',
        values: ['warning', 'danger', 'info', 'none'],
      },
      {
        name: 'placement',
        type: 'Placement',
        values: ['top', 'bottom', 'left', 'right'],
      },
      {
        name: 'trigger',
        type: 'PopconfirmTrigger',
        values: ['click', 'manual'],
      },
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
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'inline',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: ['update:open', 'confirm', 'cancel'],
    slots: ['default', 'title', 'description', 'icon', 'actions'],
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
        values: ['top', 'bottom', 'left', 'right'],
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
      {
        name: 'dock',
        type: "'bottom'",
        values: ['bottom'],
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'panelStyle',
        type: 'Record<string, string | number>',
      },
      {
        name: 'panelClass',
        type: 'string',
      },
    ],
    events: ['update:open'],
    slots: ['default', 'content', 'title'],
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
        values: ['center', 'top', 'bottom', 'left', 'right'],
      },
      {
        name: 'size',
        type: 'PopupSize | undefined',
        values: ['sm', 'md', 'lg', 'auto'],
      },
      {
        name: 'width',
        type: 'string | number | undefined',
      },
      {
        name: 'height',
        type: 'string | number | undefined',
      },
      {
        name: 'mask',
        type: 'boolean | undefined',
        values: ['true', 'false'],
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean | undefined',
        values: ['true', 'false'],
      },
      {
        name: 'closeOnEscape',
        type: 'boolean | undefined',
        values: ['true', 'false'],
      },
      {
        name: 'lockScroll',
        type: 'boolean | undefined',
        values: ['true', 'false'],
      },
      {
        name: 'trapFocus',
        type: 'boolean | undefined',
        values: ['true', 'false'],
      },
      {
        name: 'initialFocus',
        type: "'first' | 'panel' | undefined",
        values: ['first', 'panel'],
      },
      {
        name: 'beforeClose',
        type: '(() => boolean | Promise<boolean>) | undefined',
      },
      {
        name: 'inline',
        type: 'boolean | undefined',
        values: ['true', 'false'],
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
        name: 'describedby',
        type: 'string | undefined',
      },
      {
        name: 'ariaAtomic',
        type: 'boolean | undefined',
        values: ['true', 'false'],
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
        name: 'flush',
        type: 'boolean | undefined',
        values: ['true', 'false'],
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
        type: 'TooltipPlacement',
        values: [
          'top',
          'top-start',
          'top-end',
          'bottom',
          'bottom-start',
          'bottom-end',
          'left',
          'left-start',
          'left-end',
          'right',
          'right-start',
          'right-end',
        ],
      },
      {
        name: 'trigger',
        type: 'TooltipTrigger',
        values: ['hover', 'focus', 'click'],
      },
      {
        name: 'arrow',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'offset',
        type: 'number',
      },
      {
        name: 'maxWidth',
        type: 'string | number',
      },
      {
        name: 'openDelay',
        type: 'number',
      },
      {
        name: 'closeDelay',
        type: 'number',
      },
      {
        name: 'open',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'defaultOpen',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'disabled',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: ['update:open'],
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
        name: 'vertical',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'duration',
        type: 'number',
      },
      {
        name: 'touchable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'peek',
        type: 'number',
      },
      {
        name: 'scale',
        type: 'number',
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
      {
        name: 'countup',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'live',
        type: "'off' | 'polite' | 'assertive'",
        values: ['off', 'polite', 'assertive'],
      },
    ],
    events: ['change', 'finish'],
    slots: ['default', 'prefix', 'suffix'],
  },
  {
    name: 'UDescriptions',
    package: '@uilo/kit-descriptions',
    props: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'column',
        type: 'number',
      },
      {
        name: 'bordered',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'DescriptionsSize',
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'layout',
        type: 'DescriptionsLayout',
        values: ['horizontal', 'vertical'],
      },
      {
        name: 'colon',
        type: 'boolean',
        values: ['true', 'false'],
      },
    ],
    events: [],
    slots: ['default', 'title', 'extra'],
  },
  {
    name: 'UDescriptionsItem',
    package: '@uilo/kit-descriptions',
    props: [
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'span',
        type: 'number',
      },
    ],
    events: [],
    slots: ['default', 'label'],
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
        name: 'srcset',
        type: 'string',
      },
      {
        name: 'sizes',
        type: 'string',
      },
      {
        name: 'loading',
        type: "'eager' | 'lazy'",
        values: ['eager', 'lazy'],
      },
      {
        name: 'decoding',
        type: "'async' | 'sync' | 'auto'",
        values: ['async', 'sync', 'auto'],
      },
      {
        name: 'fetchPriority',
        type: "'high' | 'low' | 'auto'",
        values: ['high', 'low', 'auto'],
      },
      {
        name: 'crossOrigin',
        type: "'anonymous' | 'use-credentials' | ''",
        values: ['anonymous', 'use-credentials'],
      },
      {
        name: 'referrerPolicy',
        type: 'ImageReferrerPolicy',
        values: [
          'no-referrer',
          'no-referrer-when-downgrade',
          'origin',
          'origin-when-cross-origin',
          'same-origin',
          'strict-origin',
          'strict-origin-when-cross-origin',
          'unsafe-url',
        ],
      },
      {
        name: 'draggable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'alt',
        type: 'string',
      },
      {
        name: 'fit',
        type: 'ImageFit',
        values: ['cover', 'contain', 'fill', 'none', 'scale-down'],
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
        name: 'split',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        values: ['sm', 'md', 'lg'],
      },
      {
        name: 'activeKey',
        type: 'string',
      },
      {
        name: 'defaultActiveKey',
        type: 'string',
      },
      {
        name: 'loading',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'loadingRows',
        type: 'number',
      },
      {
        name: 'emptyText',
        type: 'string',
      },
    ],
    events: ['select', 'click', 'update:activeKey', 'active-change'],
    slots: ['item', 'prefix', 'suffix', 'value', 'header', 'footer', 'empty'],
  },
  {
    name: 'UStatistic',
    package: '@uilo/kit-statistic',
    props: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'value',
        type: 'number | string',
      },
      {
        name: 'precision',
        type: 'number',
      },
      {
        name: 'prefix',
        type: 'string',
      },
      {
        name: 'suffix',
        type: 'string',
      },
      {
        name: 'groupSeparator',
        type: 'string',
      },
      {
        name: 'decimalSeparator',
        type: 'string',
      },
      {
        name: 'formatter',
        type: '(value: number) => string',
      },
      {
        name: 'trend',
        type: 'StatisticTrend',
        values: ['up', 'down', 'flat'],
      },
      {
        name: 'trendLabel',
        type: 'string',
      },
    ],
    events: [],
    slots: ['default', 'title', 'prefix', 'suffix'],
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
      {
        name: 'caption',
        type: 'string',
      },
      {
        name: 'selectable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectedKeys',
        type: '(string | number)[]',
      },
      {
        name: 'defaultSelectedKeys',
        type: '(string | number)[]',
      },
      {
        name: 'sortKey',
        type: 'string',
      },
      {
        name: 'sortOrder',
        type: 'TableSortOrder | null',
        values: ['asc', 'desc'],
      },
      {
        name: 'defaultSortKey',
        type: 'string',
      },
      {
        name: 'defaultSortOrder',
        type: 'TableSortOrder',
        values: ['asc', 'desc'],
      },
      {
        name: 'stickyHeader',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'maxHeight',
        type: 'string | number',
      },
      {
        name: 'loadingRows',
        type: 'number',
      },
    ],
    events: [
      'update:selectedKeys',
      'selection-change',
      'update:sortKey',
      'update:sortOrder',
      'sort-change',
    ],
    slots: ['cell', 'empty'],
  },
  {
    name: 'UTimeline',
    package: '@uilo/kit-timeline',
    props: [
      {
        name: 'mode',
        type: 'TimelineMode',
        values: ['left', 'right', 'alternate'],
      },
      {
        name: 'reverse',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'size',
        type: 'TimelineSize',
        values: ['sm', 'md'],
      },
    ],
    events: [],
    slots: ['default'],
  },
  {
    name: 'UTimelineItem',
    package: '@uilo/kit-timeline',
    props: [
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'time',
        type: 'string',
      },
      {
        name: 'variant',
        type: 'TimelineVariant',
        values: ['default', 'success', 'warning', 'danger', 'info'],
      },
    ],
    events: [],
    slots: ['default', 'title', 'time', 'dot'],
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
        name: 'defaultExpandedKeys',
        type: 'string[]',
      },
      {
        name: 'defaultExpandAll',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectedKey',
        type: 'string',
      },
      {
        name: 'defaultSelectedKey',
        type: 'string',
      },
      {
        name: 'multiple',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'selectedKeys',
        type: 'string[]',
      },
      {
        name: 'defaultSelectedKeys',
        type: 'string[]',
      },
      {
        name: 'depthOffset',
        type: 'number',
      },
      {
        name: 'indentOffset',
        type: 'number',
      },
      {
        name: 'checkable',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'checkedKeys',
        type: 'string[]',
      },
      {
        name: 'defaultCheckedKeys',
        type: 'string[]',
      },
      {
        name: 'checkStrictly',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'checkOnSelect',
        type: 'boolean',
        values: ['true', 'false'],
      },
      {
        name: 'indent',
        type: 'number',
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
    events: [
      'update:expandedKeys',
      'select',
      'update:selectedKey',
      'update:selectedKeys',
      'update:checkedKeys',
      'check-change',
    ],
    slots: ['node', 'empty'],
  },
  {
    name: 'UiloConfigProvider',
    package: '@uilo/kit-config',
    props: [
      {
        name: 'config',
        type: 'UiloConfigPatch',
      },
    ],
    events: [],
    slots: [],
  },
  {
    name: 'UILO_CONFIG_KEY',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloConfigApi',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloConfigOptions',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloComponentDefault',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloComponentDefaults',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloComponentEventHandlers',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloConfig',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloConfigPatch',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UPickerProps',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloLocaleMessages',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloSize',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloStyleMode',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloTheme',
    package: '@uilo/kit-config',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UILO_STYLE_ATTRIBUTE',
    package: '@uilo/kit-style',
    props: [],
    events: [],
    slots: [],
  },
  {
    name: 'UiloStyleMode',
    package: '@uilo/kit-style',
    props: [],
    events: [],
    slots: [],
  },
];

export const functions: { name: string; package: string }[] = [
  {
    name: 'ICON_PATHS',
    package: '@uilo/kit-icon',
  },
  {
    name: 'iconRegistry',
    package: '@uilo/kit-icon',
  },
  {
    name: 'createIcon',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconArrowLeft',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconArrowRight',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconArrowUp',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconArrowDown',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconChevronLeft',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconChevronRight',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconChevronUp',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconChevronDown',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconClose',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconCheck',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconPlus',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconMinus',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconSearch',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconRefresh',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconRotate',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconUndo',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconZoomIn',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconZoomOut',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconSettings',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconMoreHorizontal',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconMoreVertical',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconEdit',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconTrash',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconCopy',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconDownload',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconUpload',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconShare',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconFilter',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconExternalLink',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconInfo',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconWarning',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconError',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconSuccess',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconQuestion',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconEye',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconEyeOff',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconUser',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconLock',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconMail',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconPhone',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconCalendar',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconClock',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconLocation',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconHome',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconMenu',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconGrid',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconList',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconStar',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconHeart',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconImage',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconPlay',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconPause',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconVolume',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconBell',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconFolder',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconFile',
    package: '@uilo/kit-icon',
  },
  {
    name: 'UIconLink',
    package: '@uilo/kit-icon',
  },
  {
    name: 'addDays',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'addMonths',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'addYears',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'buildMonthMatrix',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'clampDate',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'endOfMonth',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'formatDate',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'getDaysInMonth',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'getWeekNumber',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'isSameDay',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'isSameMonth',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'isSameYear',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'isWithinRange',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'parseDate',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'startOfDay',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'startOfMonth',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'startOfWeek',
    package: '@uilo/kit-calendar',
  },
  {
    name: 'buildOptions',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'clampTime',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'compareTime',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'formatTime',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'formatTimeParts',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'isTimeWithin',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'normalizeTime',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'parseTime',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'partsToSeconds',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'secondsToParts',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'usesSeconds',
    package: '@uilo/kit-time-picker',
  },
  {
    name: 'showLoadingBlock',
    package: '@uilo/kit-loading-block',
  },
  {
    name: 'showLoadingOverlay',
    package: '@uilo/kit-loading-overlay',
  },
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
    name: 'useMobileDrawer',
    package: '@uilo/kit-drawer',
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
    name: 'useComponentDefaults',
    package: '@uilo/kit-config',
  },
  {
    name: 'useMobileMode',
    package: '@uilo/kit-config',
  },
  {
    name: 'useComponentProps',
    package: '@uilo/kit-config',
  },
  {
    name: 'useComponentEvents',
    package: '@uilo/kit-config',
  },
  {
    name: 'useComponentSlots',
    package: '@uilo/kit-config',
  },
  {
    name: 'createUiloConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'uiloConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'useUiloConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'readInputMode',
    package: '@uilo/kit-config',
  },
  {
    name: 'useInputMode',
    package: '@uilo/kit-config',
  },
  {
    name: 'BUTTON_GROUP_KEY',
    package: '@uilo/kit-config',
  },
  {
    name: 'FORM_CONTEXT_KEY',
    package: '@uilo/kit-config',
  },
  {
    name: 'resolveSize',
    package: '@uilo/kit-config',
  },
  {
    name: 'enUS',
    package: '@uilo/kit-config',
  },
  {
    name: 'locales',
    package: '@uilo/kit-config',
  },
  {
    name: 'zhCN',
    package: '@uilo/kit-config',
  },
  {
    name: 'defaultUiloConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'mergeConfig',
    package: '@uilo/kit-config',
  },
  {
    name: 'mergeComponentDefault',
    package: '@uilo/kit-config',
  },
  {
    name: 'mergeComponentDefaults',
    package: '@uilo/kit-config',
  },
  {
    name: 'DEFAULT_UILO_STYLE_MODE',
    package: '@uilo/kit-style',
  },
  {
    name: 'getStyleMode',
    package: '@uilo/kit-style',
  },
  {
    name: 'setStyleMode',
    package: '@uilo/kit-style',
  },
  {
    name: 'mergeSubEvents',
    package: '@uilo/kit-sub-components',
  },
  {
    name: 'mergeSubProps',
    package: '@uilo/kit-sub-components',
  },
  {
    name: 'applyTokens',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'setTokens',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'getSystemTheme',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'getTheme',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'resolveTheme',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'setBrand',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'setTheme',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'Z_LAYER_BASE',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'Z_LAYER_SIZE',
    package: '@uilo/kit-tokens',
  },
  {
    name: 'canvasToDataUrl',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'canvasToBlob',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'downloadBlob',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'downloadCanvas',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'imageToCanvas',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'loadImage',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'renderImage',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'renderImageToBlob',
    package: '@uilo/kit-canvas',
  },
  {
    name: 'copyText',
    package: '@uilo/kit-clipboard',
  },
  {
    name: 'readText',
    package: '@uilo/kit-clipboard',
  },
  {
    name: 'parseEnvInfo',
    package: '@uilo/kit-env',
  },
  {
    name: 'getEnvInfo',
    package: '@uilo/kit-env',
  },
  {
    name: 'isBrowser',
    package: '@uilo/kit-env',
  },
  {
    name: 'isElectron',
    package: '@uilo/kit-env',
  },
  {
    name: 'isMobile',
    package: '@uilo/kit-env',
  },
  {
    name: 'isIOS',
    package: '@uilo/kit-env',
  },
  {
    name: 'isAndroid',
    package: '@uilo/kit-env',
  },
  {
    name: 'isWeChat',
    package: '@uilo/kit-env',
  },
  {
    name: 'isStandalone',
    package: '@uilo/kit-env',
  },
  {
    name: 'getQueryParam',
    package: '@uilo/kit-env',
  },
  {
    name: 'createLocation',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'PreventError',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'resolveLocation',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'serializeLocation',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'DEFAULT_CAT_BASE_REG',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'DEFAULT_HISTORY_KEY',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'DEFAULT_TIME_KEY',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'createRouterStrategy',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'createExternalStrategy',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'createNativeStrategy',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'defaultStrategies',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'attachLinkHijack',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'createThroughParamsPlugin',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'addThroughParams',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'getRouteLocation',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'getRouteQuery',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'getThroughParams',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'removeThroughParams',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'LOCATION_KEY',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'provideLocation',
    package: '@uilo/kit-navigation',
  },
  {
    name: 'useLocation',
    package: '@uilo/kit-navigation',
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
    name: 'useOverlayContainer',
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
    name: 'createImperative',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'openImperative',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'lockBodyScroll',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useScrollLock',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useAnchorLayout',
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
    name: 'Z_LAYER_MAX',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'acquireZIndex',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'releaseZIndex',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'resetZIndex',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'useZIndex',
    package: '@uilo/kit-overlay',
  },
  {
    name: 'loadScript',
    package: '@uilo/kit-script',
  },
  {
    name: 'clearScriptCache',
    package: '@uilo/kit-script',
  },
  {
    name: 'parsePx',
    package: '@uilo/kit-unit',
  },
  {
    name: 'isMobileUnitMode',
    package: '@uilo/kit-unit',
  },
  {
    name: 'toUnit',
    package: '@uilo/kit-unit',
  },
  {
    name: 'px',
    package: '@uilo/kit-unit',
  },
  {
    name: 'toFontUnit',
    package: '@uilo/kit-unit',
  },
  {
    name: 'useAsyncAction',
    package: '@uilo/kit-use-async-action',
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
  '@uilo/kit-alert',
  '@uilo/kit-app-shell',
  '@uilo/kit-aspect-ratio',
  '@uilo/kit-async-content',
  '@uilo/kit-auto-complete',
  '@uilo/kit-avatar',
  '@uilo/kit-badge',
  '@uilo/kit-breadcrumb',
  '@uilo/kit-button',
  '@uilo/kit-button-group',
  '@uilo/kit-calendar',
  '@uilo/kit-canvas',
  '@uilo/kit-card',
  '@uilo/kit-carousel',
  '@uilo/kit-cascader',
  '@uilo/kit-checkbox',
  '@uilo/kit-checkbox-group',
  '@uilo/kit-clipboard',
  '@uilo/kit-collapse',
  '@uilo/kit-color-picker',
  '@uilo/kit-config',
  '@uilo/kit-countdown',
  '@uilo/kit-date-picker',
  '@uilo/kit-date-time-picker',
  '@uilo/kit-descriptions',
  '@uilo/kit-dialog',
  '@uilo/kit-divider',
  '@uilo/kit-drawer',
  '@uilo/kit-dropdown',
  '@uilo/kit-env',
  '@uilo/kit-form',
  '@uilo/kit-form-field',
  '@uilo/kit-grid',
  '@uilo/kit-i18n',
  '@uilo/kit-icon',
  '@uilo/kit-image',
  '@uilo/kit-image-viewer',
  '@uilo/kit-input',
  '@uilo/kit-input-number',
  '@uilo/kit-input-otp',
  '@uilo/kit-label',
  '@uilo/kit-link',
  '@uilo/kit-list',
  '@uilo/kit-loading-block',
  '@uilo/kit-loading-overlay',
  '@uilo/kit-mentions',
  '@uilo/kit-menu',
  '@uilo/kit-navigation',
  '@uilo/kit-overlay',
  '@uilo/kit-pagination',
  '@uilo/kit-popconfirm',
  '@uilo/kit-popover',
  '@uilo/kit-popup',
  '@uilo/kit-progress',
  '@uilo/kit-radio',
  '@uilo/kit-radio-group',
  '@uilo/kit-rate',
  '@uilo/kit-result',
  '@uilo/kit-script',
  '@uilo/kit-segmented',
  '@uilo/kit-select',
  '@uilo/kit-skeleton',
  '@uilo/kit-slider',
  '@uilo/kit-spinner',
  '@uilo/kit-splitter',
  '@uilo/kit-stack',
  '@uilo/kit-statistic',
  '@uilo/kit-steps',
  '@uilo/kit-sticky',
  '@uilo/kit-style',
  '@uilo/kit-sub-components',
  '@uilo/kit-switch',
  '@uilo/kit-table',
  '@uilo/kit-tabs',
  '@uilo/kit-tag',
  '@uilo/kit-textarea',
  '@uilo/kit-time-picker',
  '@uilo/kit-timeline',
  '@uilo/kit-toast',
  '@uilo/kit-tokens',
  '@uilo/kit-toolbar',
  '@uilo/kit-tooltip',
  '@uilo/kit-transfer',
  '@uilo/kit-tree',
  '@uilo/kit-tree-select',
  '@uilo/kit-typography',
  '@uilo/kit-unit',
  '@uilo/kit-upload',
  '@uilo/kit-use-async-action',
  '@uilo/kit-use-controllable-state',
  '@uilo/kit-use-id',
];

export const packageMeta: PackageMeta[] = [
  {
    package: '@uilo/kit-avatar',
    category: 'basic',
    dir: 'avatar',
    slug: 'avatar',
    kind: 'component',
  },
  {
    package: '@uilo/kit-badge',
    category: 'basic',
    dir: 'badge',
    slug: 'badge',
    kind: 'component',
  },
  {
    package: '@uilo/kit-button',
    category: 'basic',
    dir: 'button',
    slug: 'button',
    kind: 'component',
  },
  {
    package: '@uilo/kit-button-group',
    category: 'basic',
    dir: 'button-group',
    slug: 'button-group',
    kind: 'component',
  },
  {
    package: '@uilo/kit-icon',
    category: 'basic',
    dir: 'icon',
    slug: 'icon',
    kind: 'component',
  },
  {
    package: '@uilo/kit-link',
    category: 'basic',
    dir: 'link',
    slug: 'link',
    kind: 'component',
  },
  {
    package: '@uilo/kit-tag',
    category: 'basic',
    dir: 'tag',
    slug: 'tag',
    kind: 'component',
  },
  {
    package: '@uilo/kit-typography',
    category: 'basic',
    dir: 'typography',
    slug: 'typography',
    kind: 'component',
  },
  {
    package: '@uilo/kit-auto-complete',
    category: 'form',
    dir: 'auto-complete',
    slug: 'auto-complete',
    kind: 'component',
  },
  {
    package: '@uilo/kit-calendar',
    category: 'form',
    dir: 'calendar',
    slug: 'calendar',
    kind: 'component',
  },
  {
    package: '@uilo/kit-cascader',
    category: 'form',
    dir: 'cascader',
    slug: 'cascader',
    kind: 'component',
  },
  {
    package: '@uilo/kit-checkbox',
    category: 'form',
    dir: 'checkbox',
    slug: 'checkbox',
    kind: 'component',
  },
  {
    package: '@uilo/kit-checkbox-group',
    category: 'form',
    dir: 'checkbox-group',
    slug: 'checkbox-group',
    kind: 'component',
  },
  {
    package: '@uilo/kit-color-picker',
    category: 'form',
    dir: 'color-picker',
    slug: 'color-picker',
    kind: 'component',
  },
  {
    package: '@uilo/kit-date-picker',
    category: 'form',
    dir: 'date-picker',
    slug: 'date-picker',
    kind: 'component',
  },
  {
    package: '@uilo/kit-date-time-picker',
    category: 'form',
    dir: 'date-time-picker',
    slug: 'date-time-picker',
    kind: 'component',
  },
  {
    package: '@uilo/kit-form',
    category: 'form',
    dir: 'form',
    slug: 'form',
    kind: 'component',
  },
  {
    package: '@uilo/kit-form-field',
    category: 'form',
    dir: 'form-field',
    slug: 'form-field',
    kind: 'component',
  },
  {
    package: '@uilo/kit-input',
    category: 'form',
    dir: 'input',
    slug: 'input',
    kind: 'component',
  },
  {
    package: '@uilo/kit-input-number',
    category: 'form',
    dir: 'input-number',
    slug: 'input-number',
    kind: 'component',
  },
  {
    package: '@uilo/kit-input-otp',
    category: 'form',
    dir: 'input-otp',
    slug: 'input-otp',
    kind: 'component',
  },
  {
    package: '@uilo/kit-label',
    category: 'form',
    dir: 'label',
    slug: 'label',
    kind: 'component',
  },
  {
    package: '@uilo/kit-mentions',
    category: 'form',
    dir: 'mentions',
    slug: 'mentions',
    kind: 'component',
  },
  {
    package: '@uilo/kit-radio',
    category: 'form',
    dir: 'radio',
    slug: 'radio',
    kind: 'component',
  },
  {
    package: '@uilo/kit-radio-group',
    category: 'form',
    dir: 'radio-group',
    slug: 'radio-group',
    kind: 'component',
  },
  {
    package: '@uilo/kit-rate',
    category: 'form',
    dir: 'rate',
    slug: 'rate',
    kind: 'component',
  },
  {
    package: '@uilo/kit-select',
    category: 'form',
    dir: 'select',
    slug: 'select',
    kind: 'component',
  },
  {
    package: '@uilo/kit-slider',
    category: 'form',
    dir: 'slider',
    slug: 'slider',
    kind: 'component',
  },
  {
    package: '@uilo/kit-switch',
    category: 'form',
    dir: 'switch',
    slug: 'switch',
    kind: 'component',
  },
  {
    package: '@uilo/kit-textarea',
    category: 'form',
    dir: 'textarea',
    slug: 'textarea',
    kind: 'component',
  },
  {
    package: '@uilo/kit-time-picker',
    category: 'form',
    dir: 'time-picker',
    slug: 'time-picker',
    kind: 'component',
  },
  {
    package: '@uilo/kit-transfer',
    category: 'form',
    dir: 'transfer',
    slug: 'transfer',
    kind: 'component',
  },
  {
    package: '@uilo/kit-tree-select',
    category: 'form',
    dir: 'tree-select',
    slug: 'tree-select',
    kind: 'component',
  },
  {
    package: '@uilo/kit-upload',
    category: 'form',
    dir: 'upload',
    slug: 'upload',
    kind: 'component',
  },
  {
    package: '@uilo/kit-alert',
    category: 'feedback',
    dir: 'alert',
    slug: 'alert',
    kind: 'component',
  },
  {
    package: '@uilo/kit-async-content',
    category: 'feedback',
    dir: 'async-content',
    slug: 'async-content',
    kind: 'component',
  },
  {
    package: '@uilo/kit-loading-block',
    category: 'feedback',
    dir: 'loading-block',
    slug: 'loading-block',
    kind: 'component',
  },
  {
    package: '@uilo/kit-loading-overlay',
    category: 'feedback',
    dir: 'loading-overlay',
    slug: 'loading-overlay',
    kind: 'component',
  },
  {
    package: '@uilo/kit-progress',
    category: 'feedback',
    dir: 'progress',
    slug: 'progress',
    kind: 'component',
  },
  {
    package: '@uilo/kit-result',
    category: 'feedback',
    dir: 'result',
    slug: 'result',
    kind: 'component',
  },
  {
    package: '@uilo/kit-skeleton',
    category: 'feedback',
    dir: 'skeleton',
    slug: 'skeleton',
    kind: 'component',
  },
  {
    package: '@uilo/kit-spinner',
    category: 'feedback',
    dir: 'spinner',
    slug: 'spinner',
    kind: 'component',
  },
  {
    package: '@uilo/kit-toast',
    category: 'feedback',
    dir: 'toast',
    slug: 'toast',
    kind: 'component',
  },
  {
    package: '@uilo/kit-app-shell',
    category: 'layout',
    dir: 'app-shell',
    slug: 'app-shell',
    kind: 'component',
  },
  {
    package: '@uilo/kit-aspect-ratio',
    category: 'layout',
    dir: 'aspect-ratio',
    slug: 'aspect-ratio',
    kind: 'component',
  },
  {
    package: '@uilo/kit-card',
    category: 'layout',
    dir: 'card',
    slug: 'card',
    kind: 'component',
  },
  {
    package: '@uilo/kit-collapse',
    category: 'layout',
    dir: 'collapse',
    slug: 'collapse',
    kind: 'component',
  },
  {
    package: '@uilo/kit-divider',
    category: 'layout',
    dir: 'divider',
    slug: 'divider',
    kind: 'component',
  },
  {
    package: '@uilo/kit-grid',
    category: 'layout',
    dir: 'grid',
    slug: 'grid',
    kind: 'component',
  },
  {
    package: '@uilo/kit-splitter',
    category: 'layout',
    dir: 'splitter',
    slug: 'splitter',
    kind: 'component',
  },
  {
    package: '@uilo/kit-stack',
    category: 'layout',
    dir: 'stack',
    slug: 'stack',
    kind: 'component',
  },
  {
    package: '@uilo/kit-sticky',
    category: 'layout',
    dir: 'sticky',
    slug: 'sticky',
    kind: 'component',
  },
  {
    package: '@uilo/kit-tabs',
    category: 'layout',
    dir: 'tabs',
    slug: 'tabs',
    kind: 'component',
  },
  {
    package: '@uilo/kit-toolbar',
    category: 'layout',
    dir: 'toolbar',
    slug: 'toolbar',
    kind: 'component',
  },
  {
    package: '@uilo/kit-breadcrumb',
    category: 'navigation',
    dir: 'breadcrumb',
    slug: 'breadcrumb',
    kind: 'component',
  },
  {
    package: '@uilo/kit-menu',
    category: 'navigation',
    dir: 'menu',
    slug: 'menu',
    kind: 'component',
  },
  {
    package: '@uilo/kit-pagination',
    category: 'navigation',
    dir: 'pagination',
    slug: 'pagination',
    kind: 'component',
  },
  {
    package: '@uilo/kit-segmented',
    category: 'navigation',
    dir: 'segmented',
    slug: 'segmented',
    kind: 'component',
  },
  {
    package: '@uilo/kit-steps',
    category: 'navigation',
    dir: 'steps',
    slug: 'steps',
    kind: 'component',
  },
  {
    package: '@uilo/kit-dialog',
    category: 'overlay',
    dir: 'dialog',
    slug: 'dialog',
    kind: 'component',
  },
  {
    package: '@uilo/kit-drawer',
    category: 'overlay',
    dir: 'drawer',
    slug: 'drawer',
    kind: 'component',
  },
  {
    package: '@uilo/kit-dropdown',
    category: 'overlay',
    dir: 'dropdown',
    slug: 'dropdown',
    kind: 'component',
  },
  {
    package: '@uilo/kit-image-viewer',
    category: 'overlay',
    dir: 'image-viewer',
    slug: 'image-viewer',
    kind: 'component',
  },
  {
    package: '@uilo/kit-popconfirm',
    category: 'overlay',
    dir: 'popconfirm',
    slug: 'popconfirm',
    kind: 'component',
  },
  {
    package: '@uilo/kit-popover',
    category: 'overlay',
    dir: 'popover',
    slug: 'popover',
    kind: 'component',
  },
  {
    package: '@uilo/kit-popup',
    category: 'overlay',
    dir: 'popup',
    slug: 'popup',
    kind: 'component',
  },
  {
    package: '@uilo/kit-tooltip',
    category: 'overlay',
    dir: 'tooltip',
    slug: 'tooltip',
    kind: 'component',
  },
  {
    package: '@uilo/kit-carousel',
    category: 'data',
    dir: 'carousel',
    slug: 'carousel',
    kind: 'component',
  },
  {
    package: '@uilo/kit-countdown',
    category: 'data',
    dir: 'countdown',
    slug: 'countdown',
    kind: 'component',
  },
  {
    package: '@uilo/kit-descriptions',
    category: 'data',
    dir: 'descriptions',
    slug: 'descriptions',
    kind: 'component',
  },
  {
    package: '@uilo/kit-image',
    category: 'data',
    dir: 'image',
    slug: 'image',
    kind: 'component',
  },
  {
    package: '@uilo/kit-list',
    category: 'data',
    dir: 'list',
    slug: 'list',
    kind: 'component',
  },
  {
    package: '@uilo/kit-statistic',
    category: 'data',
    dir: 'statistic',
    slug: 'statistic',
    kind: 'component',
  },
  {
    package: '@uilo/kit-table',
    category: 'data',
    dir: 'table',
    slug: 'table',
    kind: 'component',
  },
  {
    package: '@uilo/kit-timeline',
    category: 'data',
    dir: 'timeline',
    slug: 'timeline',
    kind: 'component',
  },
  {
    package: '@uilo/kit-tree',
    category: 'data',
    dir: 'tree',
    slug: 'tree',
    kind: 'component',
  },
  {
    package: '@uilo/kit-config',
    category: 'commons',
    dir: 'config',
    slug: 'kit-config',
    kind: 'library',
  },
  {
    package: '@uilo/kit-style',
    category: 'commons',
    dir: 'style',
    slug: 'kit-style',
    kind: 'library',
  },
  {
    package: '@uilo/kit-sub-components',
    category: 'commons',
    dir: 'sub-components',
    slug: 'kit-sub-components',
    kind: 'library',
  },
  {
    package: '@uilo/kit-tokens',
    category: 'commons',
    dir: 'tokens',
    slug: 'kit-tokens',
    kind: 'library',
  },
  {
    package: '@uilo/kit-canvas',
    category: 'functions',
    dir: 'canvas',
    slug: 'kit-canvas',
    kind: 'library',
  },
  {
    package: '@uilo/kit-clipboard',
    category: 'functions',
    dir: 'clipboard',
    slug: 'kit-clipboard',
    kind: 'library',
  },
  {
    package: '@uilo/kit-env',
    category: 'functions',
    dir: 'env',
    slug: 'kit-env',
    kind: 'library',
  },
  {
    package: '@uilo/kit-i18n',
    category: 'functions',
    dir: 'i18n',
    slug: 'kit-i18n',
    kind: 'library',
  },
  {
    package: '@uilo/kit-navigation',
    category: 'functions',
    dir: 'navigation',
    slug: 'kit-navigation',
    kind: 'library',
  },
  {
    package: '@uilo/kit-overlay',
    category: 'functions',
    dir: 'overlay',
    slug: 'kit-overlay',
    kind: 'library',
  },
  {
    package: '@uilo/kit-script',
    category: 'functions',
    dir: 'script',
    slug: 'kit-script',
    kind: 'library',
  },
  {
    package: '@uilo/kit-unit',
    category: 'functions',
    dir: 'unit',
    slug: 'kit-unit',
    kind: 'library',
  },
  {
    package: '@uilo/kit-use-async-action',
    category: 'hooks',
    dir: 'use-async-action',
    slug: 'kit-use-async-action',
    kind: 'library',
  },
  {
    package: '@uilo/kit-use-controllable-state',
    category: 'hooks',
    dir: 'use-controllable-state',
    slug: 'kit-use-controllable-state',
    kind: 'library',
  },
  {
    package: '@uilo/kit-use-id',
    category: 'hooks',
    dir: 'use-id',
    slug: 'kit-use-id',
    kind: 'library',
  },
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
