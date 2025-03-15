# useElementScale Composable 使用文档

`useElementScale` 是一个Vue 3 Composable，用于控制元素的缩放和位置，主要适用于弹窗缩小/放大功能。它提供了流畅的动画效果和位置记忆功能。

## 功能特性

- 元素的缩放动画（放大/缩小）
- 记忆并恢复元素位置
- 可自定义动画参数（缩放比例、持续时间等）
- 动画状态管理和事件回调
- 与GSAP动画库集成

## 基本用法

```vue
<template>
  <div class="container">
    <div ref="targetElement" class="target-element">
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
const { isMinimized, isScaling, scaleOut, scaleIn, setLastPosition } = useElementScale({
  initialOptions: {
    toScale: 0.3, // 目标缩放比例
    fromScale: 1, // 原始缩放比例
    defaultPosition: { x: 0, y: 200 }, // 默认缩放位置
    duration: 0.4, // 动画持续时间
    transformOrigin: 'center', // 变换原点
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
</style>
```

## API 参考

### 参数

`useElementScale` 接受一个配置对象，包含以下选项：

```typescript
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
  onScaleStart?: (direction: 'in' | 'out') => void // 缩放开始回调
  onScaleEnd?: (direction: 'in' | 'out', position: { x: number; y: number; scale: number }) => void // 缩放结束回调
}
```

### 返回值

```typescript
{
  // 状态
  isScaling: Ref<boolean>;    // 是否正在缩放中
  isMinimized: Ref<boolean>;  // 是否处于缩小状态
  lastPosition: Ref<{x: number, y: number}>; // 最后缩放位置

  // 方法
  scaleOut: (element: HTMLElement, customOptions?: Partial<ScaleOptions>) => boolean; // 缩小元素
  scaleIn: (element: HTMLElement, customOptions?: Partial<ScaleOptions>) => boolean;  // 放大元素
  setLastPosition: (position: {x: number, y: number}) => void; // 设置最后位置
  testScale: (element: HTMLElement) => boolean; // 测试元素是否可缩放
}
```

## 与拖拽功能集成

`useElementScale` 可以与拖拽功能（如 v-drag 指令）集成使用：

1. 在拖拽结束时，调用 `setLastPosition` 更新位置
2. 确保拖拽和缩放使用相同的元素引用

```js
// 拖拽结束回调
const onDragEnd = (pos) => {
  // 更新 useElementScale 中的位置记忆
  setLastPosition(pos)
  // 可能还需要更新其他状态
  position.value = { ...pos }
}

// 使用 v-drag 指令时
v-drag="{
  enabled: isMinimized,
  snapEnabled: true,
  scaleFactor: 0.2,
  position: position,
  onDragEnd: onDragEnd
}"
```

## 常见问题

1. **元素缩放后不可见**: 确保元素的 CSS 样式设置了适当的 z-index 和 position
2. **缩放动画不流畅**: 添加 `will-change: transform` 和 `transform: translateZ(0)` 启用硬件加速
3. **动画起点不正确**: 检查是否正确设置了 `transformOrigin`
4. **拖拽位置不记忆**: 确保正确调用了 `setLastPosition` 方法
