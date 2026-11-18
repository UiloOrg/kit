// 由 scripts/gen-playground-meta.mjs 生成，禁止手改。
export interface PropMeta {
  name: string;
  type: string;
}

export interface ComponentMeta {
  name: string;
  package: string;
  props: PropMeta[];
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
      },
      {
        name: 'fit',
        type: 'AvatarFit',
      },
      {
        name: 'status',
        type: 'AvatarStatus',
      },
    ],
  },
  {
    name: 'UBadge',
    package: '@uilo/kit-badge',
    props: [
      {
        name: 'variant',
        type: 'BadgeVariant',
      },
      {
        name: 'dot',
        type: 'boolean',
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
      },
      {
        name: 'hidden',
        type: 'boolean',
      },
      {
        name: 'color',
        type: 'string',
      },
    ],
  },
  {
    name: 'UButton',
    package: '@uilo/kit-button',
    props: [
      {
        name: 'disabled',
        type: 'boolean',
      },
      {
        name: 'loading',
        type: 'boolean',
      },
      {
        name: 'loadingSize',
        type: "'sm' | 'md' | 'lg'",
      },
      {
        name: 'loadingColor',
        type: 'string',
      },
      {
        name: 'block',
        type: 'boolean',
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
      },
      {
        name: 'variant',
        type: 'ButtonVariant',
      },
      {
        name: 'size',
        type: 'ButtonSize',
      },
      {
        name: 'plain',
        type: 'boolean',
      },
      {
        name: 'link',
        type: 'boolean',
      },
      {
        name: 'text',
        type: 'boolean',
      },
      {
        name: 'round',
        type: 'boolean',
      },
      {
        name: 'circle',
        type: 'boolean',
      },
      {
        name: 'dashed',
        type: 'boolean',
      },
      {
        name: 'autofocus',
        type: 'boolean',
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
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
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
      },
    ],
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
      },
      {
        name: 'variant',
        type: 'LinkVariant',
      },
      {
        name: 'underline',
        type: 'boolean',
      },
      {
        name: 'rel',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
    ],
  },
  {
    name: 'UCheckbox',
    package: '@uilo/kit-checkbox',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'indeterminate',
        type: 'boolean',
      },
      {
        name: 'disabled',
        type: 'boolean',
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
      },
      {
        name: 'htmlFor',
        type: 'string',
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'size',
        type: 'InputSize',
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
      {
        name: 'readonly',
        type: 'boolean',
      },
      {
        name: 'invalid',
        type: 'boolean',
      },
      {
        name: 'clearable',
        type: 'boolean',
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
      },
      {
        name: 'size',
        type: 'LabelSize',
      },
    ],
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
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
      {
        name: 'name',
        type: 'string',
      },
    ],
  },
  {
    name: 'USelect',
    package: '@uilo/kit-select',
    props: [
      {
        name: 'modelValue',
        type: 'string | number',
      },
      {
        name: 'options',
        type: 'SelectOption[]',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
      },
      {
        name: 'placeholder',
        type: 'string',
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
      {
        name: 'invalid',
        type: 'boolean',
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
      },
      {
        name: 'showValue',
        type: 'boolean',
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
  },
  {
    name: 'UStepper',
    package: '@uilo/kit-stepper',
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
        name: 'precision',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
      {
        name: 'readonly',
        type: 'boolean',
      },
      {
        name: 'size',
        type: 'StepperSize',
      },
      {
        name: 'controls',
        type: 'boolean',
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
  },
  {
    name: 'USwitch',
    package: '@uilo/kit-switch',
    props: [
      {
        name: 'modelValue',
        type: 'boolean',
      },
      {
        name: 'label',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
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
      },
      {
        name: 'id',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'readonly',
        type: 'boolean',
      },
      {
        name: 'invalid',
        type: 'boolean',
      },
      {
        name: 'resize',
        type: "'none' | 'vertical' | 'horizontal' | 'both'",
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
      },
      {
        name: 'autoUpload',
        type: 'boolean',
      },
      {
        name: 'fileList',
        type: 'UploadFile[]',
      },
      {
        name: 'drag',
        type: 'boolean',
      },
    ],
  },
  {
    name: 'UAlert',
    package: '@uilo/kit-alert',
    props: [
      {
        name: 'variant',
        type: 'AlertVariant',
      },
      {
        name: 'title',
        type: 'string',
      },
      {
        name: 'closable',
        type: 'boolean',
      },
      {
        name: 'closeLabel',
        type: 'string',
      },
    ],
  },
  {
    name: 'UAsyncContent',
    package: '@uilo/kit-async-content',
    props: [],
  },
  {
    name: 'UEmpty',
    package: '@uilo/kit-empty',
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
        name: 'size',
        type: "'sm' | 'md'",
      },
      {
        name: 'loading',
        type: 'boolean',
      },
      {
        name: 'image',
        type: 'string',
      },
      {
        name: 'actionText',
        type: 'string',
      },
      {
        name: 'onAction',
        type: '() => void',
      },
    ],
  },
  {
    name: 'UErrorState',
    package: '@uilo/kit-error-state',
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
        name: 'retryText',
        type: 'string',
      },
      {
        name: 'size',
        type: 'ErrorStateSize',
      },
    ],
  },
  {
    name: 'ULoadingBlock',
    package: '@uilo/kit-loading',
    props: [],
  },
  {
    name: 'ULoadingOverlay',
    package: '@uilo/kit-loading',
    props: [],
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
      },
      {
        name: 'variant',
        type: 'ProgressVariant',
      },
      {
        name: 'showLabel',
        type: 'boolean',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'width',
        type: 'string',
      },
      {
        name: 'height',
        type: 'string',
      },
    ],
  },
  {
    name: 'USpinner',
    package: '@uilo/kit-spinner',
    props: [
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | number",
      },
      {
        name: 'variant',
        type: "'line' | 'point'",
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
      },
      {
        name: 'open',
        type: 'boolean',
      },
      {
        name: 'message',
        type: 'string',
      },
      {
        name: 'position',
        type: 'ToastPosition',
      },
      {
        name: 'type',
        type: 'ToastType',
      },
      {
        name: 'duration',
        type: 'number',
      },
      {
        name: 'closable',
        type: 'boolean',
      },
      {
        name: 'closeLabel',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'padding',
        type: "'none' | 'sm' | 'md' | 'lg'",
      },
    ],
  },
  {
    name: 'UDivider',
    package: '@uilo/kit-divider',
    props: [
      {
        name: 'orientation',
        type: 'DividerOrientation',
      },
      {
        name: 'text',
        type: 'string',
      },
      {
        name: 'dashed',
        type: 'boolean',
      },
    ],
  },
  {
    name: 'UGrid',
    package: '@uilo/kit-grid',
    props: [
      {
        name: 'columns',
        type: 'number',
      },
      {
        name: 'gap',
        type: 'GridGap',
      },
      {
        name: 'minItemWidth',
        type: 'string',
      },
    ],
  },
  {
    name: 'UStack',
    package: '@uilo/kit-stack',
    props: [
      {
        name: 'direction',
        type: 'StackDirection',
      },
      {
        name: 'gap',
        type: 'StackGap',
      },
      {
        name: 'align',
        type: 'StackAlign',
      },
      {
        name: 'justify',
        type: 'StackJustify',
      },
      {
        name: 'wrap',
        type: 'boolean',
      },
    ],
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
      },
      {
        name: 'target',
        type: 'string | HTMLElement',
      },
    ],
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
      },
      {
        name: 'type',
        type: 'TabsType',
      },
      {
        name: 'sticky',
        type: 'boolean',
      },
      {
        name: 'stickyOffset',
        type: 'number | string',
      },
      {
        name: 'showAll',
        type: 'boolean',
      },
      {
        name: 'animated',
        type: 'boolean',
      },
      {
        name: 'fillScreen',
        type: 'boolean',
      },
      {
        name: 'tabAutoWidth',
        type: 'boolean',
      },
      {
        name: 'scrollspy',
        type: 'boolean',
      },
      {
        name: 'duration',
        type: 'number',
      },
    ],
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
      },
    ],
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
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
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
        name: 'pageSize',
        type: 'number',
      },
      {
        name: 'modelValue',
        type: 'number',
      },
      {
        name: 'siblingCount',
        type: 'number',
      },
      {
        name: 'disabled',
        type: 'boolean',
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
      },
      {
        name: 'target',
        type: "'_self' | '_blank'",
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
      },
      {
        name: 'disabled',
        type: 'boolean',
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
      },
      {
        name: 'router',
        type: 'Router',
      },
      {
        name: 'openExternal',
        type: "(url: string, target?: '_self' | '_blank') => void",
      },
      {
        name: 'custom',
        type: 'boolean',
      },
    ],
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
  },
  {
    name: 'USteps',
    package: '@uilo/kit-steps',
    props: [],
  },
  {
    name: 'UStep',
    package: '@uilo/kit-steps',
    props: [],
  },
  {
    name: 'UActionSheet',
    package: '@uilo/kit-action-sheet',
    props: [
      {
        name: 'open',
        type: 'boolean',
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
      },
      {
        name: 'appendTo',
        type: 'OverlayTarget',
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
      },
      {
        name: 'lockScroll',
        type: 'boolean',
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
      },
    ],
  },
  {
    name: 'UDialog',
    package: '@uilo/kit-dialog',
    props: [
      {
        name: 'open',
        type: 'boolean',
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
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
      },
      {
        name: 'closable',
        type: 'boolean',
      },
      {
        name: 'lockScroll',
        type: 'boolean',
      },
      {
        name: 'trapFocus',
        type: 'boolean',
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
      },
    ],
  },
  {
    name: 'UDrawer',
    package: '@uilo/kit-drawer',
    props: [
      {
        name: 'open',
        type: 'boolean',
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
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
      },
      {
        name: 'closeOnEscape',
        type: 'boolean',
      },
      {
        name: 'closable',
        type: 'boolean',
      },
      {
        name: 'lockScroll',
        type: 'boolean',
      },
      {
        name: 'trapFocus',
        type: 'boolean',
      },
      {
        name: 'beforeClose',
        type: '() => boolean | Promise<boolean>',
      },
      {
        name: 'inline',
        type: 'boolean',
      },
    ],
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
      },
      {
        name: 'items',
        type: 'DropdownItem[]',
      },
      {
        name: 'open',
        type: 'boolean',
      },
      {
        name: 'placement',
        type: "'bottom-start' | 'bottom-end'",
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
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
      },
      {
        name: 'zoom',
        type: 'boolean',
      },
      {
        name: 'rotate',
        type: 'boolean',
      },
      {
        name: 'indicators',
        type: 'ImageViewerIndicators',
      },
      {
        name: 'closeOnBackdrop',
        type: 'boolean',
      },
    ],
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
      },
      {
        name: 'open',
        type: 'boolean',
      },
      {
        name: 'placement',
        type: 'Placement',
      },
      {
        name: 'trigger',
        type: 'PopoverTrigger',
      },
      {
        name: 'label',
        type: 'string',
      },
    ],
  },
  {
    name: 'UPopup',
    package: '@uilo/kit-popup',
    props: [
      {
        name: 'open',
        type: 'boolean',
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
      },
      {
        name: 'ariaLive',
        type: "'off' | 'polite' | 'assertive' | undefined",
      },
      {
        name: 'panelClass',
        type: 'string | undefined',
      },
    ],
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
      },
      {
        name: 'content',
        type: 'string',
      },
      {
        name: 'placement',
        type: "'top' | 'bottom'",
      },
      {
        name: 'disabled',
        type: 'boolean',
      },
    ],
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
      },
      {
        name: 'interval',
        type: 'number',
      },
      {
        name: 'loop',
        type: 'boolean',
      },
      {
        name: 'indicators',
        type: 'CarouselIndicators',
      },
      {
        name: 'arrows',
        type: 'boolean',
      },
      {
        name: 'pauseOnHover',
        type: 'boolean',
      },
    ],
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
      },
    ],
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
      },
      {
        name: 'emptyText',
        type: 'string',
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
      },
    ],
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
      },
      {
        name: 'lazy',
        type: 'boolean',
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
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
      },
    ],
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
      },
      {
        name: 'striped',
        type: 'boolean',
      },
      {
        name: 'bordered',
        type: 'boolean',
      },
      {
        name: 'loading',
        type: 'boolean',
      },
      {
        name: 'emptyText',
        type: 'string',
      },
    ],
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
  },
  {
    name: 'UiloConfigProvider',
    package: '@uilo/kit-config',
    props: [],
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
  '@uilo/kit-empty',
  '@uilo/kit-error-state',
  '@uilo/kit-form-field',
  '@uilo/kit-grid',
  '@uilo/kit-icon',
  '@uilo/kit-image',
  '@uilo/kit-image-viewer',
  '@uilo/kit-input',
  '@uilo/kit-label',
  '@uilo/kit-link',
  '@uilo/kit-list',
  '@uilo/kit-loading',
  '@uilo/kit-menu',
  '@uilo/kit-overlay',
  '@uilo/kit-pagination',
  '@uilo/kit-popover',
  '@uilo/kit-popup',
  '@uilo/kit-progress',
  '@uilo/kit-radio',
  '@uilo/kit-radio-group',
  '@uilo/kit-router-link',
  '@uilo/kit-select',
  '@uilo/kit-sidebar',
  '@uilo/kit-skeleton',
  '@uilo/kit-slider',
  '@uilo/kit-spinner',
  '@uilo/kit-stack',
  '@uilo/kit-stepper',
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
