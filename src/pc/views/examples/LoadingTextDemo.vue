<template>
  <div class="loading-text-demo">
    <h2>loadingText参数测试</h2>

    <!-- 使用对象形式和loadingText参数 -->
    <div class="test-section">
      <h3>对象形式 + loadingText</h3>
      <div
        v-el-loading="{
          show: loading1,
          loadingText: '通过loadingText参数设置的文本',
          height: '120px'
        }"
        class="loading-container"
      >
        <p>测试内容</p>
      </div>
      <el-button @click="toggleLoading1">{{ loading1 ? '关闭' : '显示' }}加载</el-button>
    </div>

    <!-- 使用对象形式和loadingText + text参数，测试优先级 -->
    <div class="test-section">
      <h3>对象形式 + loadingText和text (loadingText优先)</h3>
      <div
        v-el-loading="{
          show: loading2,
          loadingText: '这是loadingText参数(应该显示这个)',
          text: '这是text参数(不应该显示)',
          height: '120px'
        }"
        class="loading-container"
      >
        <p>测试内容</p>
      </div>
      <el-button @click="toggleLoading2">{{ loading2 ? '关闭' : '显示' }}加载</el-button>
    </div>

    <!-- 使用Promise形式和loadingText参数 -->
    <div class="test-section">
      <h3>Promise形式 + loadingText</h3>
      <div v-el-loading="promiseLoading" class="loading-container">
        <p>测试内容</p>
      </div>
      <el-button @click="startPromiseLoading">启动加载</el-button>
    </div>

    <!-- 测试全局配置 -->
    <div class="test-section">
      <h3>使用全局配置</h3>
      <div v-el-loading="loading3" class="loading-container global-config">
        <p>测试内容</p>
      </div>
      <el-button @click="toggleLoading3">{{ loading3 ? '关闭' : '显示' }}加载</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 对象形式 + loadingText
const loading1 = ref(false)
const toggleLoading1 = () => {
  loading1.value = !loading1.value
}

// 对象形式 + loadingText和text
const loading2 = ref(false)
const toggleLoading2 = () => {
  loading2.value = !loading2.value
}

// Promise形式 + loadingText
const promiseLoading = ref(null)
const startPromiseLoading = () => {
  const promise = new Promise(resolve => {
    setTimeout(() => {
      resolve()
    }, 3000)
  })

  promiseLoading.value = {
    promise,
    loadingText: 'Promise中通过loadingText参数设置的文本',
    height: '120px'
  }
}

// 全局配置测试
const loading3 = ref(false)
const toggleLoading3 = () => {
  loading3.value = !loading3.value
}
</script>

<style lang="scss" scoped>
.loading-text-demo {
  padding: 20px;

  h2 {
    margin-bottom: 20px;
  }

  .test-section {
    margin-bottom: 30px;

    h3 {
      margin-bottom: 10px;
    }

    .loading-container {
      width: 100%;
      height: 120px;
      background-color: #f5f7fa;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;
      border-radius: 4px;

      &.global-config {
        background-color: #e6f7ff;
      }

      p {
        color: #333;
      }
    }

    .el-button {
      margin-top: 10px;
    }
  }
}
</style>
