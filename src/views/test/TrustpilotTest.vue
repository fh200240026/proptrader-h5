<template>
  <div class="trustpilot-test-page">
    <div class="test-container">
      <el-card class="test-card">
        <template #header>
          <div class="card-header">
            <h2>Trustpilot 邀请测试</h2>
            <p>测试Trustpilot评价邀请功能</p>
          </div>
        </template>

        <el-form
          ref="formRef"
          :model="formData"
          :rules="formRules"
          label-width="120px"
          class="test-form"
        >
          <el-form-item label="收件人邮箱" prop="recipientEmail">
            <el-input
              v-model="formData.recipientEmail"
              placeholder="请输入收件人邮箱地址"
              clearable
            />
          </el-form-item>

          <el-form-item label="收件人姓名" prop="recipientName">
            <el-input v-model="formData.recipientName" placeholder="请输入收件人姓名" clearable />
          </el-form-item>

          <el-form-item label="参考ID" prop="referenceId">
            <el-input v-model="formData.referenceId" placeholder="请输入订单号或参考ID" clearable />
          </el-form-item>

          <el-form-item label="邀请来源" prop="source">
            <el-select v-model="formData.source" placeholder="请选择邀请来源" style="width: 100%">
              <el-option label="邀请脚本" value="InvitationScript" />
              <el-option label="订单完成" value="OrderComplete" />
              <el-option label="客服邀请" value="CustomerService" />
              <el-option label="手动邀请" value="ManualInvitation" />
              <el-option label="自动触发" value="AutoTrigger" />
            </el-select>
          </el-form-item>

          <el-form-item label="位置ID" prop="locationId">
            <el-input v-model="formData.locationId" placeholder="请输入位置标识" clearable />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="handleSubmit" :loading="submitting" size="large">
              发送Trustpilot邀请
            </el-button>
            <el-button @click="handleReset" size="large"> 重置表单 </el-button>
          </el-form-item>
        </el-form>

        <!-- 结果显示区域 -->
        <el-divider content-position="left">执行结果</el-divider>

        <div class="result-section">
          <el-alert
            v-if="lastResult"
            :title="lastResult.success ? '邀请发送成功！' : '邀请发送失败'"
            :type="lastResult.success ? 'success' : 'error'"
            :description="lastResult.message"
            :closable="false"
            show-icon
          />

          <div v-if="lastResult && lastResult.success" class="success-details">
            <h4>发送的邀请信息：</h4>
            <el-descriptions :column="1" border>
              <el-descriptions-item label="收件人邮箱">
                {{ lastResult.data.recipientEmail }}
              </el-descriptions-item>
              <el-descriptions-item label="收件人姓名">
                {{ lastResult.data.recipientName }}
              </el-descriptions-item>
              <el-descriptions-item label="参考ID">
                {{ lastResult.data.referenceId }}
              </el-descriptions-item>
              <el-descriptions-item label="邀请来源">
                {{ lastResult.data.source }}
              </el-descriptions-item>
              <el-descriptions-item label="位置ID">
                {{ lastResult.data.locationId }}
              </el-descriptions-item>
              <el-descriptions-item label="发送时间">
                {{ lastResult.timestamp }}
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </div>

        <!-- 历史记录 -->
        <el-divider content-position="left">测试历史</el-divider>

        <div class="history-section">
          <el-timeline v-if="testHistory.length > 0">
            <el-timeline-item
              v-for="(item, index) in testHistory"
              :key="index"
              :timestamp="item.timestamp"
              :type="item.success ? 'success' : 'danger'"
            >
              <div class="timeline-content">
                <p>
                  <strong>{{ item.success ? '成功' : '失败' }}</strong
                  >: {{ item.message }}
                </p>
                <p>
                  <small
                    >邮箱: {{ item.data.recipientEmail }} | 姓名:
                    {{ item.data.recipientName }}</small
                  >
                </p>
              </div>
            </el-timeline-item>
          </el-timeline>

          <el-empty v-else description="暂无测试记录" />

          <el-button
            v-if="testHistory.length > 0"
            @click="clearHistory"
            type="danger"
            text
            style="margin-top: 16px"
          >
            清空历史记录
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 表单数据
const formData = reactive({
  recipientEmail: 'keralacs1@gmail.com',
  recipientName: 'Reshma',
  referenceId: 'Order_07141327',
  source: 'InvitationScript',
  locationId: 'IP地址'
})

// 表单校验规则
const formRules = {
  recipientEmail: [
    { required: true, message: '请输入收件人邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  recipientName: [
    { required: true, message: '请输入收件人姓名', trigger: 'blur' },
    { min: 2, max: 50, message: '姓名长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  referenceId: [{ required: true, message: '请输入参考ID', trigger: 'blur' }],
  source: [{ required: true, message: '请选择邀请来源', trigger: 'change' }],
  locationId: [{ required: true, message: '请输入位置ID', trigger: 'blur' }]
}

// 其他响应式数据
const formRef = ref()
const submitting = ref(false)
const lastResult = ref(null)
const testHistory = ref([])

// 检查Trustpilot SDK是否可用
const checkTrustpilotSDK = () => {
  return typeof window.tp === 'function'
}

// 发送Trustpilot邀请
const sendTrustpilotInvitation = async invitationData => {
  return new Promise((resolve, reject) => {
    try {
      if (!checkTrustpilotSDK()) {
        throw new Error('Trustpilot SDK尚未加载完成')
      }

      // 调用Trustpilot API
      console.log('invitationData: ', invitationData)
      window.tp('createInvitation', invitationData)

      // 由于Trustpilot API是异步的，我们无法直接获取结果
      // 这里模拟成功响应
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Trustpilot邀请API调用成功',
          data: invitationData
        })
      }, 1000)
    } catch (error) {
      reject({
        success: false,
        message: error.message || '邀请发送失败',
        data: invitationData
      })
    }
  })
}

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return

  try {
    // 验证表单
    await formRef.value.validate()

    submitting.value = true

    // 构建邀请数据
    const invitationData = { ...formData }

    // 发送邀请
    const result = await sendTrustpilotInvitation(invitationData)

    // 添加时间戳
    result.timestamp = new Date().toLocaleString('zh-CN')

    // 更新结果
    lastResult.value = result

    // 添加到历史记录
    testHistory.value.unshift({ ...result })

    // 显示成功消息
    ElMessage.success('Trustpilot邀请发送成功！')

    console.log('Trustpilot邀请测试成功:', result)
  } catch (error) {
    console.error('Trustpilot邀请测试失败:', error)

    const errorResult = {
      success: false,
      message: error.message || '未知错误',
      data: { ...formData },
      timestamp: new Date().toLocaleString('zh-CN')
    }

    lastResult.value = errorResult
    testHistory.value.unshift(errorResult)

    ElMessage.error(errorResult.message)
  } finally {
    submitting.value = false
  }
}

// 重置表单
const handleReset = () => {
  if (!formRef.value) return

  formRef.value.resetFields()
  lastResult.value = null
}

// 清空历史记录
const clearHistory = async () => {
  try {
    await ElMessageBox.confirm('确定要清空所有测试历史记录吗？', '确认操作', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    testHistory.value = []
    ElMessage.success('历史记录已清空')
  } catch {
    // 用户取消操作
  }
}

// 组件挂载时的初始化
onMounted(() => {
  // 检查Trustpilot SDK状态
  setTimeout(() => {
    if (!checkTrustpilotSDK()) {
      ElMessage.warning('注意：Trustpilot SDK尚未完全加载，请稍后再试')
    }
  }, 2000)
})
</script>

<style lang="scss" scoped>
.trustpilot-test-page {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;

  .test-container {
    max-width: 800px;
    margin: 0 auto;

    .test-card {
      box-shadow: 0 4px 20px rgb(0 0 0 / 10%);
      border-radius: 12px;

      .card-header {
        text-align: center;

        h2 {
          margin: 0 0 8px;
          color: #303133;
          font-size: 24px;
        }

        p {
          margin: 0;
          color: #909399;
          font-size: 14px;
        }
      }

      .test-form {
        margin-top: 20px;

        :deep(.el-form-item__label) {
          color: #606266;
          font-weight: 600;
        }
      }

      .result-section {
        margin-top: 20px;

        .success-details {
          margin-top: 16px;

          h4 {
            margin: 0 0 12px;
            color: #67c23a;
            font-size: 16px;
          }
        }
      }

      .history-section {
        margin-top: 20px;

        .timeline-content {
          p {
            margin: 0 0 4px;

            &:last-child {
              margin-bottom: 0;
            }
          }
        }
      }
    }
  }
}

// 移动端适配
@media (width <= 768px) {
  .trustpilot-test-page {
    padding: 10px;

    .test-container {
      .test-card {
        :deep(.el-card__body) {
          padding: 16px;
        }

        .test-form {
          :deep(.el-form-item__label) {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>
