import {
  // 基础组件
  ElButton,
  ElInput,
  ElIcon,
  ElRow,
  ElCol,

  // 表单组件
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElCheckbox,
  ElCheckboxGroup,
  ElRadio,
  ElRadioGroup,
  ElSwitch,
  ElDatePicker,
  ElUpload,
  ElRate,
  ElInputNumber,

  // 数据展示
  ElTable,
  ElTableColumn,
  ElPagination,
  ElTag,
  ElProgress,
  ElCard,
  ElCollapse,
  ElCollapseItem,
  ElPopover,
  ElEmpty,
  ElTabs,
  ElTabPane,
  ElTooltip,
  ElDivider,
  ElSegmented,
  ElMenu,
  ElMenuItem,
  ElSubMenu,
  ElImage,

  // 反馈组件
  ElAlert,
  ElDialog,
  ElMessage,
  ElMessageBox,
  ElNotification,
  ElLoading,

  // 导航
  ElDropdown
} from 'element-plus'

// 导入图标组件
import {
  Key,
  TrendCharts,
  Medal,
  Flag,
  Check,
  Select,
  InfoFilled,
  View,
  Hide,
  Download,
  Monitor,
  Apple,
  Cellphone,
  Connection,
  Iphone,
  DocumentCopy
} from '@element-plus/icons-vue'

// Element Plus 常用组件列表
const elementPlusPlugins = [
  // 基础组件
  ElButton,
  ElInput,
  ElIcon,
  ElRow,
  ElCol,

  // 表单组件
  ElForm,
  ElFormItem,
  ElSelect,
  ElOption,
  ElCheckbox,
  ElCheckboxGroup,
  ElRadio,
  ElRadioGroup,
  ElSwitch,
  ElDatePicker,
  ElUpload,
  ElRate,
  ElInputNumber,

  // 数据展示
  ElTable,
  ElTableColumn,
  ElPagination,
  ElTag,
  ElProgress,
  ElCard,
  ElCollapse,
  ElPopover,
  ElEmpty,
  ElTabs,
  ElTabPane,
  ElTooltip,
  ElDivider,
  ElSegmented,
  ElMenu,
  ElMenuItem,
  ElSubMenu,
  ElImage,
  ElCollapseItem,

  // 反馈组件
  ElAlert,
  ElDialog,

  // 导航组件
  ElDropdown
]

// Element Plus 图标组件列表
const elementPlusIcons = [
  Key,
  TrendCharts,
  Medal,
  Flag,
  Check,
  Select,
  InfoFilled,
  View,
  Hide,
  Download,
  Monitor,
  Apple,
  Cellphone,
  Connection,
  Iphone,
  DocumentCopy
]

/**
 * 设置 Element Plus
 * 注册常用的 Element Plus 组件和全局服务
 * @param {App} app - Vue应用实例
 */
export function setupElementPlus(app) {
  // 注册 Element Plus 组件
  elementPlusPlugins.forEach(plugin => {
    app.use(plugin)
  })

  // 注册 Element Plus 图标组件
  elementPlusIcons.forEach(icon => {
    app.component(icon.name, icon)
  })

  // 注册全局服务到实例属性 (Options API)
  app.config.globalProperties.$loading = ElLoading.service
  app.config.globalProperties.$message = ElMessage
  app.config.globalProperties.$messageBox = ElMessageBox
  app.config.globalProperties.$notify = ElNotification

  // 为组合式API提供全局服务 (Composition API)
  app.provide('$loading', ElLoading.service)
  app.provide('$message', ElMessage)
  app.provide('$messageBox', ElMessageBox)
  app.provide('$notify', ElNotification)
}
