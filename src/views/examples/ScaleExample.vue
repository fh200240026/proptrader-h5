<template>
  <div class="scale-example">
    <h1>缩放示例</h1>

    <div class="controls">
      <van-button type="primary" @click="toggleScale">
        {{ isMinimized ? '放大' : '缩小' }}
      </van-button>
    </div>

    <div
      ref="scalableElement"
      class="scalable-element"
      :class="{ minimized: isMinimized }"
      v-drag="{
        enabled: isMinimized,
        snapEnabled: true,
        scaleFactor: 0.2,
        position: position,
        onDragEnd: onDragEnd
      }"
    >
      <div class="header">
        <h2>可缩放元素</h2>
        <van-icon
          name="cross"
          @click="isMinimized ? scaleIn(scalableElement) : scaleOut(scalableElement)"
        />
      </div>
      <div class="content">
        <p>这是一个使用 useElementScale 的示例。</p>
        <p>你可以点击按钮或右上角的关闭图标来缩放此元素。</p>
        <p>缩小后，你可以拖动此元素，它会记住上次的位置。</p>
      </div>
    </div>

    <div class="status">
      <h3>当前状态：</h3>
      <p>缩放状态: {{ isMinimized ? '已缩小' : '正常大小' }}</p>
      <p>动画进行中: {{ isScaling ? '是' : '否' }}</p>
      <p>位置: x: {{ position.x.toFixed(0) }}px, y: {{ position.y.toFixed(0) }}px</p>
      <p>最后位置: x: {{ lastPosition.x.toFixed(0) }}px, y: {{ lastPosition.y.toFixed(0) }}px</p>
    </div>

    <div class="logs">
      <h3>操作日志：</h3>
      <div class="log-container">
        <div v-for="(log, index) in logs" :key="index" class="log-item">
          {{ log }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import useElementScale from '@/composables/useElementScale'

// 元素引用
const scalableElement = ref(null)

// 拖拽位置
const position = ref({ x: 0, y: 0 })

// 日志记录
const logs = ref([])

// 添加日志
const addLog = message => {
  const timestamp = new Date().toLocaleTimeString()
  logs.value.unshift(`[${timestamp}] ${message}`)
  // 限制日志数量
  if (logs.value.length > 10) {
    logs.value.pop()
  }
}

// 初始化缩放Composable
const { isMinimized, isScaling, lastPosition, scaleOut, scaleIn, setLastPosition } =
  useElementScale({
    initialOptions: {
      toScale: 0.3, // 目标缩放比例
      fromScale: 1, // 初始缩放比例
      defaultPosition: { x: 0, y: 100 }, // 默认缩小位置
      duration: 0.5, // 动画持续时间（秒）
      transformOrigin: '50% 0%', // 变换原点（从顶部中间开始）
      onScaleStart: direction => {
        addLog(`开始${direction === 'in' ? '放大' : '缩小'}动画`)
      },
      onScaleEnd: (direction, pos) => {
        addLog(
          `${direction === 'in' ? '放大' : '缩小'}动画完成，位置: (${pos.x.toFixed(0)}, ${pos.y.toFixed(0)})`
        )
      }
    }
  })

// 切换缩放状态
const toggleScale = () => {
  if (isMinimized.value) {
    scaleIn(scalableElement.value)
  } else {
    scaleOut(scalableElement.value)
  }
}

// 拖拽结束回调
const onDragEnd = pos => {
  addLog(`拖拽结束，位置: (${pos.x.toFixed(0)}, ${pos.y.toFixed(0)})`)
  setLastPosition(pos)
  position.value = { ...pos }
}
</script>

<style lang="scss" scoped>
.scale-example {
  display: flex;
  flex-direction: column;
  margin: 0 auto;
  padding: 16px;
  gap: 16px;
  max-width: 800px;

  h1 {
    text-align: center;
    margin-bottom: 16px;
  }

  .controls {
    display: flex;
    justify-content: center;
    margin-bottom: 16px;
  }

  .scalable-element {
    position: relative;
    width: 80%;
    margin: 0 auto;
    max-width: 500px;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
    overflow: hidden;
    will-change: transform;
    transform-origin: 50% 0%;

    &.minimized {
      position: fixed;
      z-index: 999;
      cursor: move;
      user-select: none;
      box-shadow: 0 2px 8px rgb(0 0 0 / 20%);
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background-color: #f3f4f6;
      border-bottom: 1px solid #e5e7eb;

      h2 {
        margin: 0;
        font-size: 18px;
        font-weight: 500;
      }

      .van-icon {
        color: #64748b;
        font-size: 18px;
        cursor: pointer;

        &:hover {
          color: #334155;
        }
      }
    }

    .content {
      padding: 16px;

      p {
        margin: 8px 0;
        line-height: 1.5;
      }
    }
  }

  .status {
    margin-top: 32px;
    padding: 16px;
    background-color: #f8fafc;
    border-radius: 8px;
    border: 1px solid #e2e8f0;

    h3 {
      margin-top: 0;
      margin-bottom: 12px;
      color: #334155;
    }

    p {
      margin: 6px 0;
      font-family: monospace;
    }
  }

  .logs {
    margin-top: 16px;

    h3 {
      margin-bottom: 8px;
    }

    .log-container {
      height: 200px;
      overflow-y: auto;
      padding: 8px;
      background-color: #1e293b;
      border-radius: 6px;
      color: #e2e8f0;
      font-family: monospace;
    }

    .log-item {
      padding: 4px 0;
      border-bottom: 1px solid #334155;

      &:last-child {
        border-bottom: none;
      }
    }
  }
}
</style>
