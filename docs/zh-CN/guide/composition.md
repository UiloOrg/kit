# 组件组合

产品页面大多由少量固定模式组成。下面用真实组件组合，不再额外封装抽象层。

## 表单字段

`UForm` 负责提交与校验；`UFormField` 串联标签、提示、错误与 `aria-describedby`。

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UForm } from '@uilo/kit-form';
import { UFormField } from '@uilo/kit-form-field';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

const name = ref('');
const submit = (): void => {};
</script>

<template>
  <UForm label-position="top" @submit="submit">
    <UFormField
      v-slot="{ describedBy, required }"
      label="应用名称"
      hint="小写字母、数字与点"
      required
      html-for="app-name"
    >
      <UInput id="app-name" v-model="name" :required="required" :aria-describedby="describedBy" />
    </UFormField>
    <UButton type="submit" variant="primary">保存</UButton>
  </UForm>
</template>
```

## 数据表格

单元格渲染写在表格插槽里；状态用 `UBadge` 表达，不只靠颜色。

```vue
<script setup lang="ts">
import { UBadge } from '@uilo/kit-badge';
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

const columns: TableColumn[] = [
  { key: 'name', title: '应用' },
  { key: 'version', title: '版本', width: '120px' },
  { key: 'status', title: '状态', width: '120px' },
];

const rows: TableRow[] = [
  { id: 1, name: 'Uilo Hub', version: '0.2.0', status: 'running' },
  { id: 2, name: 'Uilo Launcher', version: '0.2.0', status: 'stopped' },
];
</script>

<template>
  <UTable :columns="columns" :rows="rows" row-key="id" striped bordered>
    <template #cell="{ column, value }">
      <UBadge
        v-if="column.key === 'status'"
        :variant="value === 'running' ? 'success' : 'neutral'"
        :label="value === 'running' ? '运行中' : '已停止'"
      />
      <template v-else>{{ value }}</template>
    </template>
  </UTable>
</template>
```

## 触发式浮层

浮层接收触发插槽，自动管理焦点与 `Esc`。

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UTooltip } from '@uilo/kit-tooltip';
</script>

<template>
  <UTooltip content="查看当前版本与更新日志">
    <UButton size="sm">版本详情</UButton>
  </UTooltip>
</template>
```

不要把浮层放进 `overflow: hidden` 容器；托管容器会避免被裁剪。

## 布局分块

把页面拆成工具栏、列表、详情、空态等区块，再用布局原语组合：

```vue
<template>
  <div class="page">
    <header class="page__toolbar">工具栏</header>
    <main class="page__body">内容</main>
  </div>
</template>

<style scoped>
.page {
  display: grid;
  grid-template-rows: auto 1fr;
  min-height: 0;
}

.page__toolbar {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-3) var(--uilo-space-4);
  border-bottom: 1px solid var(--uilo-color-border-subtle);
}

.page__body {
  min-height: 0;
  padding: var(--uilo-space-4);
  overflow: auto;
}
</style>
```

## 下一步

- [布局与密度](/zh-CN/guide/layout)
- [可访问性](/zh-CN/guide/accessibility)
- [组件总览](/zh-CN/components/)
