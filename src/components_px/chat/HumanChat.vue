<template>
  <div v-el-loading="loading" class="human-chat">
    <div ref="containerRef" class="container">
      <div style="padding: 12px 0; min-height: 200px">
        <template v-for="item in messages" :key="item.id">
          <MessageItem :data="item" @send="handleSend" />
        </template>
        <el-empty v-if="messages.length === 0"></el-empty>
        <div v-if="outLineData.workState === 0" class="out-line-con">
          {{ $t('CHAT.your_account_manager') }}
          <span style="font-weight: bold">{{ ` ${outLineData.bdName} ` }}</span>
          {{ $t('CHAT.out_line_tip') }}:
          <a class="ai-btn" @click="emit('changeType')">Victor </a>
        </div>
      </div>
    </div>
    <div class="footer-con">
      <div
        v-if="messages?.length && messages[messages.length - 1].conversationId && showEvaluate"
        style="margin-bottom: 10px"
      >
        <EvaluateItem
          :conversationId="messages?.[messages?.length - 1]?.conversationId"
          @success="handleEvaluateSuccess"
        />
      </div>
      <div style="width: 100%">
        <el-input
          v-model="value"
          :placeholder="$t('CHAT.typeMessage')"
          @keydown.enter="handleSend()"
        >
          <template #prepend>
            <el-upload
              ref="uploadRef"
              accept="image/*, video/*"
              :action="uploadUrl"
              :before-upload="beforeUpload"
              :headers="uploadHeader"
              :limit="1"
              :on-error="handleUploadError"
              :on-success="handleUploadSuccess"
              :show-file-list="false"
            >
              <el-button>
                <el-icon><Link /></el-icon>
              </el-button>
            </el-upload>
          </template>
          <template #append>
            <el-button
              :disabled="!value"
              :loading="sendLoading"
              type="primary"
              @click="handleSend()"
            >
              <el-icon><Position /></el-icon>
            </el-button>
          </template>
        </el-input>
      </div>
    </div>
    <div v-if="showBottom" class="to-down" @click="handleDown">
      <el-icon><CaretBottom /></el-icon>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import debounce from 'lodash-es/debounce'
import dayjs from 'dayjs'
import { CaretBottom, Link, Position } from '@element-plus/icons-vue'
import { BASE_URL, WS_URL } from '@/config'
import { getMessageList, sendIm, updateReadStatus } from '@/server/api/chat'
import useWs from '@/utils/useWs'
import MessageItem from './MessageItem.vue'
import EvaluateItem from './EvaluateItem.vue'

const emit = defineEmits(['changeType'])

const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
const containerRef = ref()
const showBottom = ref(false)
const showEvaluate = ref(false)
const loading = ref(false)
const total = ref(0)
const messages = ref([])
const outLineData = ref({
  bdName: '',
  workState: 1
})
const uploadHeader = {
  'U-Auth-Token': token
}
const uploadUrl = `${BASE_URL}uploadFile`

// 滚动条滑动到最底部
const handleDown = async () => {
  if (!containerRef.value) return
  containerRef.value.scrollTop = containerRef.value?.scrollHeight
}

// 获取旧的消息，可翻页
const handleGetMessage = async () => {
  try {
    // 正在请求或者当前的total小于等于当前的messages长度，则不请求
    if (loading.value || (messages.value.length > 0 && total.value <= messages.value.length)) return
    loading.value = true
    const { code, data, dataCount } = await getMessageList({
      pageSize: 20,
      lastMessageId: messages.value[0]?.id
    })
    if (code !== '0000') return
    total.value = dataCount
    // data倒叙
    messages.value = [...data.reverse(), ...messages.value]
    if (!containerRef.value) return
    containerRef.value.scrollTop = 5
  } catch (e) {
    console.log(e)
  } finally {
    loading.value = false
  }
}

// 定义ws
const { ws, initWs } = useWs({
  useHeartSend: true,
  onMessage: async event => {
    try {
      const data = JSON.parse(event.data)
      switch (data.type) {
        case 'touristToken':
          break
        case 'kefu_message_type':
          // 消息接收
          if (data.content) {
            setTimeout(() => {
              messages.value = [...messages.value, JSON.parse(data.content)]
              outLineData.value = {
                ...outLineData.value,
                workState: 1
              }
              total.value = total.value + 1
              // 当前滚动条是否距离底部小于30px，是则滚动条滑动到最底部
              if (
                containerRef.value.scrollHeight -
                  containerRef.value.clientHeight -
                  containerRef.value.scrollTop <
                80
              ) {
                setTimeout(() => {
                  handleDown()
                }, 200)
              }
            }, 200)
          }
          break
        case 'kefu_message_read_status_change':
          // 管理员已读我的消息
          messages.value = messages.value.map(item => {
            item?.senderType === 0 && (item.readStatus = true)
            return item
          })
          break
        case 'kefu_message_conversation_close':
          messages.valuet = [
            ...messages.value,
            {
              id: 100,
              conversationId: messages.value[messages.value.length - 1].conversationId,
              contentType: 100,
              content: null,
              createTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
              senderType: 0
            }
          ]
          break
        case 'kefu_message_conversation_refresh':
          break
      }
    } catch (error) {
      console.log(error)
    }
  }
})

// 监听滚动，到0下啦更多数据，大于80展示下滑到最新消息
const getMessage = debounce(handleGetMessage, 300)
const handleScroll = e => {
  const scrollTop = e.target.scrollTop
  const scrollHeight = e.target.scrollHeight
  const clientHeight = e.target.clientHeight
  if (scrollTop + clientHeight >= scrollHeight - 80) {
    showBottom.value = false
  } else {
    showBottom.value = true
  }

  // 滑动到最顶部的时候执行获取旧的消息
  if (scrollTop === 0) {
    getMessage()
  }
}

// 发送消息
const value = ref('')
const sendLoading = ref(false)
const handleSend = async (str, contentType = 1, problemId) => {
  console.log('发送消息', str, contentType, problemId)
  const v = str || value.value
  try {
    if (sendLoading.value || !v) return
    sendLoading.value = true
    const { code, data } = await sendIm({
      contentType: contentType,
      content: v,
      problemId
    })
    if (code !== '0000') return

    messages.value = [
      ...messages.value,
      {
        id: data.messageId,
        conversationId: data.conversationId,
        contentType: contentType,
        content: v,
        createTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
        senderType: 0
      }
    ]
    outLineData.value = {
      bdName: data.bdName,
      workState: data.workState ?? 0
    }
    total.value = total.value + 1
    value.value = ''
    // 滚动条滑动到最底部
    setTimeout(() => {
      handleDown()
    }, 200)
  } catch (error) {
    console.log(error)
  } finally {
    sendLoading.value = false
  }
}

//  上传前校验
const beforeUpload = () => {
  loading.value = true
  return true
}
//  文件上上传成功
const handleUploadSuccess = (res, file) => {
  loading.value = false
  if (res.code === '0000' && res.data) {
    handleSend(res.data, file.raw.type && file.raw?.type.indexOf('video') > -1 ? 4 : 2)
  }
}

const handleUploadError = () => {
  loading.value = false
}

// 评价完成
const handleEvaluateSuccess = async type => {
  messages.value = [
    ...messages.value,
    {
      id: 1,
      conversationId: messages.value[messages.value.length - 1].conversationId,
      contentType: 1,
      content:
        type === 0
          ? "We're sorry to hear about your experience. A support specialist will follow up with you shortly.\nThank you for your feedback — we're working to improve."
          : "Thank you for your rating! We're glad we could help",
      createTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      senderType: 1
    }
  ]
  total.value = total.value + 1
  // 滚动条滑动到最底部
  setTimeout(() => {
    handleDown()
  }, 200)
}

// 消息已读
watch(
  () => messages.value,
  () => {
    if (messages.value.length && messages.value[messages.value.length - 1].conversationId) {
      updateReadStatus({
        conversationId: messages.value[messages.value.length - 1].conversationId
      })
    }
  },
  {
    immediate: true
  }
)

let showEvaluateTime = null
onMounted(async () => {
  // 已登录
  // 如果ws有token，则绑定
  token && initWs(WS_URL + `vebson/ws/message/V2?userType=0&token=${token}`)
  await handleGetMessage()
  // 获取旧的消息，然后滚动条滑动到最底部
  setTimeout(() => {
    handleDown()
  }, 200)

  // 2分钟后展示评价
  showEvaluateTime = setTimeout(() => {
    showEvaluate.value = true
  }, 120000)
  containerRef.value?.removeEventListener('scroll', handleScroll)
  containerRef.value?.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  containerRef.value?.removeEventListener('scroll', handleScroll)
  ws?.close?.()
  showEvaluateTime && clearTimeout(showEvaluateTime)
})
</script>

<style lang="scss" scoped>
.human-chat {
  height: calc(100% - 49px);
  display: flex;
  flex-direction: column;
}
.container {
  flex: 1;
  padding: 0 12px;
  overflow-y: auto;
}

.footer-con {
  padding: 12px;
  background-color: #f0f2f5;
}

.to-down {
  position: absolute;
  bottom: 100px;
  right: 15px;
  cursor: pointer;
  background-color: #d9fdd3;
  color: #333;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.out-line-con {
  padding: 2px 5px;
  border-radius: 10px;
  background-color: rgba(#03242a, 0.3);
  color: #fff;
  font-size: 10px;
  text-align: center;
  .ai-btn {
    color: $primary-color;
    cursor: pointer;
  }
}
</style>
