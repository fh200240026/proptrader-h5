<template>
  <div class="el-loading-params-demo">
    <h2>El Loading 参数兼容性演示</h2>

    <div class="demo-section">
      <h3>使用 text 参数</h3>
      <div v-el-loading="textConfig" class="loading-container">
        <p>使用 text 参数设置加载文本</p>
      </div>
      <el-button @click="toggleTextConfig">{{ textConfig.show ? '关闭' : '显示' }}加载</el-button>
    </div>

    <div class="demo-section">
      <h3>使用 loadingText 参数</h3>
      <div v-el-loading="loadingTextConfig" class="loading-container">
        <p>使用 loadingText 参数设置加载文本</p>
      </div>
      <el-button @click="toggleLoadingTextConfig"
        >{{ loadingTextConfig.show ? '关闭' : '显示' }}加载</el-button
      >
    </div>

    <div class="demo-section">
      <h3>使用元素属性</h3>
      <div
        v-el-loading="attrLoading"
        element-loading-text="通过元素属性设置的文本"
        class="loading-container"
      >
        <p>使用 element-loading-text 属性设置加载文本</p>
      </div>
      <el-button @click="toggleAttrLoading">{{ attrLoading ? '关闭' : '显示' }}加载</el-button>
    </div>

    <div class="demo-section">
      <h3>使用 Promise</h3>
      <div v-el-loading="promiseConfig" class="loading-container">
        <p>通过 Promise 设置加载文本</p>
      </div>
      <el-button @click="startPromiseLoading">启动 Promise 加载</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// 使用 text 参数
const textConfig = reactive({
  show: false,
  text: '使用 text 参数加载中...',
  height: '150px'
})
const toggleTextConfig = () => {
  textConfig.show = !textConfig.show
}

// 使用 loadingText 参数
const loadingTextConfig = reactive({
  show: false,
  loadingText: '使用 loadingText 参数加载中...',
  height: '150px'
})
const toggleLoadingTextConfig = () => {
  loadingTextConfig.show = !loadingTextConfig.show
}

// 使用元素属性
const attrLoading = ref(false)
const toggleAttrLoading = () => {
  attrLoading.value = !attrLoading.value
}

// 使用 Promise
const promiseConfig = ref(null)
const startPromiseLoading = () => {
  const promise = new Promise(resolve => {
    setTimeout(() => {
      resolve()
    }, 3000)
  })

  promiseConfig.value = {
    promise,
    text: 'Promise 加载中...',
    height: '150px'
  }
}
</script>

<style lang="scss" scoped>
.el-loading-params-demo {
  padding: 20px;

  h2 {
    margin-bottom: 20px;
    font-size: 22px;
    color: #333;
  }

  .demo-section {
    margin-bottom: 30px;

    h3 {
      margin-bottom: 10px;
      font-size: 18px;
      color: #333;
    }

    .loading-container {
      width: 100%;
      height: 150px;
      background-color: #f5f7fa;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;
      border-radius: 4px;

      p {
        color: #606266;
      }
    }

    .el-button {
      margin-top: 10px;
    }
  }
}
</style>
