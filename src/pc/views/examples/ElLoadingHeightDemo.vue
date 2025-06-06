<template>
  <div class="el-loading-height-demo">
    <h2>El Loading 高度参数演示</h2>

    <div class="demo-section">
      <h3>默认高度 (100%)</h3>
      <div v-el-loading="loading1" element-loading-text="加载中..." class="loading-container">
        <p>默认高度的加载区域</p>
      </div>
      <el-button @click="toggleLoading1">{{ loading1 ? '关闭' : '显示' }}加载</el-button>
    </div>

    <div class="demo-section">
      <h3>自定义高度 (200px)</h3>
      <div
        v-el-loading="loading2"
        element-loading-text="加载中..."
        element-loading-height="200px"
        class="loading-container"
      >
        <p>高度为200px的加载区域</p>
      </div>
      <el-button @click="toggleLoading2">{{ loading2 ? '关闭' : '显示' }}加载</el-button>
    </div>

    <div class="demo-section">
      <h3>对象参数设置高度 (300px)</h3>
      <div v-el-loading="loadingConfig" class="loading-container">
        <p>使用对象参数设置高度为300px的加载区域</p>
      </div>
      <el-button @click="toggleLoadingConfig"
        >{{ loadingConfig.show ? '关闭' : '显示' }}加载</el-button
      >
    </div>

    <div class="demo-section">
      <h3>Promise加载 (250px)</h3>
      <div v-el-loading="promiseLoading" class="loading-container">
        <p>使用Promise控制加载，高度为250px</p>
      </div>
      <el-button @click="startPromiseLoading">启动异步加载</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

// 简单布尔值控制
const loading1 = ref(false)
const toggleLoading1 = () => {
  loading1.value = !loading1.value
}

// 简单布尔值控制 + 元素属性高度
const loading2 = ref(false)
const toggleLoading2 = () => {
  loading2.value = !loading2.value
}

// 对象参数控制
const loadingConfig = reactive({
  show: false,
  text: '使用对象参数加载中...',
  height: '300px'
})
const toggleLoadingConfig = () => {
  loadingConfig.show = !loadingConfig.show
}

// Promise控制
const promiseLoading = ref(null)
const startPromiseLoading = () => {
  const promise = new Promise(resolve => {
    setTimeout(() => {
      resolve()
    }, 3000)
  })

  promiseLoading.value = {
    promise,
    text: 'Promise控制的加载中...',
    height: '250px'
  }
}
</script>

<style lang="scss" scoped>
.el-loading-height-demo {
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
      background-color: #f5f7fa;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;
      border-radius: 4px;
      padding: 20px;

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
