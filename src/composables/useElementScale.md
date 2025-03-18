# useElementScale Composable 使用文档

`useElementScale` 是一个Vue 3 Composable，用于控制元素的缩放和位置，主要适用于弹窗缩小/放大功能。它提供了流畅的动画效果、位置记忆功能，以及滚动时的显示/隐藏控制。

## 功能特性

- 元素的缩放动画（放大/缩小）
- 记忆并恢复元素位置
- 滚动时自动显示/隐藏
- 可自定义动画参数（缩放比例、持续时间等）
- 动画状态管理和事件回调
- 与GSAP动画库集成

## 基本用法

```vue
<template>
  <div class="container">
    <div
      ref="targetElement"
      class="target-element"
      :class="{ 'is-hidden': isMinimized && !isVisible }"
    >
      <button @click="handleMinimize">缩小</button>
      <div class="content">内容区域</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import useElementScale from '@/composables/useElementScale'

// 目标元素引用
const targetElement = ref(null)

// 初始化缩放Composable
const { isMinimized, isScaling, isVisible, scaleOut, scaleIn, setLastPosition } = useElementScale({
  initialOptions: {
    toScale: 0.3, // 目标缩放比例
    fromScale: 1, // 原始缩放比例
    defaultPosition: { x: 0, y: 200 }, // 默认缩放位置
    duration: 0.4, // 动画持续时间
    transformOrigin: 'center', // 变换原点
    // 滚动显示/隐藏配置
    scrollVisibilityOptions: {
      enabled: true, // 启用滚动显示/隐藏功能
      containerSelector: '.scroll-wrapper', // 滚动容器选择器
      threshold: 30, // 触发阈值（像素）
      hideDelay: 150 // 显示延迟（毫秒）
    },
    onScaleStart: direction => {
      console.log(`${direction === 'in' ? '放大' : '缩小'}动画开始`)
    },
    onScaleEnd: (direction, pos) => {
      console.log(`${direction === 'in' ? '放大' : '缩小'}动画结束，位置:`, pos)
    }
  }
})

// 缩小元素方法
const handleMinimize = () => {
  if (!isMinimized.value) {
    scaleOut(targetElement.value)
  } else {
    scaleIn(targetElement.value)
  }
}

// 拖拽结束时更新位置
const onDragEnd = pos => {
  setLastPosition(pos)
}

// 如果有拖拽功能，可以集成
onMounted(() => {
  // 可以在这里初始化拖拽功能
  // 并设置拖拽结束回调 onDragEnd
})
</script>

<style scoped>
.target-element {
  position: relative;
  width: 300px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  /* 为了动画效果，设置变换原点 */
  transform-origin: center;
  will-change: transform;
}

/* 当处于缩小状态时可应用的样式 */
.minimized {
  cursor: move;
  user-select: none;
  z-index: 9999;
}

/* 滚动隐藏时的过渡效果 */
.is-hidden {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s ease,
    visibility 0.2s ease;
}
</style>
```

## API 参考

### 参数

`useElementScale` 接受一个配置对象，包含以下选项：

```typescript
interface ScrollVisibilityOptions {
  enabled?: boolean // 是否启用滚动显示/隐藏功能，默认 false
  containerSelector?: string // 滚动容器选择器，默认 '.scroll-wrapper'
  threshold?: number // 滚动触发阈值（像素），默认 30
  hideDelay?: number // 滚动停止后显示延迟（毫秒），默认 150
}

interface ScaleOptions {
  toScale?: number // 目标缩放比例，默认 0.2
  fromScale?: number // 初始缩放比例，默认 1
  defaultPosition?: {
    // 默认缩放位置
    x: number
    y: number
  }
  duration?: number // 动画持续时间（秒），默认 0.5
  transformOrigin?: string // 变换原点，默认 '0% 50%'
  scrollVisibilityOptions?: ScrollVisibilityOptions // 滚动显示/隐藏配置
  onScaleStart?: (direction: 'in' | 'out') => void // 缩放开始回调
  onScaleEnd?: (direction: 'in' | 'out', position: { x: number; y: number; scale: number }) => void // 缩放结束回调
}
```

### 返回值

```typescript
{
  // 状态
  isScaling: Ref<boolean>     // 是否正在缩放中
  isMinimized: Ref<boolean>   // 是否处于缩小状态
  isVisible: Ref<boolean>     // 元素是否可见（用于滚动时的显示控制）
  lastPosition: Ref<{x: number, y: number}>  // 最后缩放位置

  // 方法
  scaleOut: (element: HTMLElement, customOptions?: Partial<ScaleOptions>) => boolean  // 缩小元素
  scaleIn: (element: HTMLElement, customOptions?: Partial<ScaleOptions>) => boolean   // 放大元素
  setLastPosition: (position: {x: number, y: number}) => void  // 设置最后位置
  testScale: (element: HTMLElement) => boolean  // 测试元素是否可缩放
}
```

## 滚动显示/隐藏功能

`useElementScale` 提供了滚动时自动显示/隐藏的功能，通过 `scrollVisibilityOptions` 配置：

1. **启用功能**：

   ```js
   scrollVisibilityOptions: {
     enabled: true,  // 启用滚动显示/隐藏
     containerSelector: '.scroll-wrapper',  // 指定滚动容器
     threshold: 30,  // 滚动超过30px触发隐藏
     hideDelay: 150  // 滚动停止150ms后显示
   }
   ```

2. **CSS过渡效果**：

   ```css
   .is-hidden {
     opacity: 0;
     visibility: hidden;
     transition:
       opacity 0.2s ease,
       visibility 0.2s ease;
   }
   ```

3. **工作原理**：
   - 当用户滚动超过阈值（threshold）时，元素自动隐藏
   - 滚动停止后等待延迟时间（hideDelay）再显示
   - 支持触摸滑动和鼠标滚轮
   - 仅在元素处于缩小状态时生效

## 与拖拽功能集成

`useElementScale` 可以与拖拽功能（如 v-drag 指令）集成使用：

```js
// 拖拽配置
v-drag="{
  enabled: isMinimized,
  snapEnabled: true,
  scaleFactor: 0.2,
  position: position,
  onDragEnd: pos => setLastPosition(pos)
}"
```

## 注意事项

1. **滚动监听**：

   - 滚动监听功能会自动在组件挂载时添加，卸载时移除
   - 只在元素处于缩小状态（isMinimized 为 true）时生效
   - 需要正确设置 `containerSelector` 以匹配实际的滚动容器

2. **性能优化**：

   - 使用 `will-change: transform` 启用硬件加速
   - 滚动事件使用 `passive: true` 提高性能
   - 使用防抖处理滚动显示，避免频繁切换状态

3. **样式设置**：
   - 确保元素设置了正确的 `transform-origin`
   - 缩小状态时建议设置适当的 `z-index`
   - 添加平滑的过渡效果提升用户体验

## 常见问题

1. **元素不显示/隐藏**：

   - 检查 `scrollVisibilityOptions.enabled` 是否为 true
   - 确认 `containerSelector` 是否正确匹配到滚动容器
   - 验证 CSS 类名和过渡效果是否正确应用

2. **滚动触发不灵敏**：

   - 调整 `threshold` 值，降低可提高灵敏度
   - 确保滚动容器正确设置了 `overflow` 属性

3. **显示延迟不合适**：

   - 通过 `hideDelay` 调整显示延迟时间
   - 可以根据实际需求设置更短或更长的延迟

4. **与其他功能冲突**：
   - 确保滚动容器的事件冒泡不被阻止
   - 检查是否有其他事件监听器干扰
