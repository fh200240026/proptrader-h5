<template>
  <div v-el-loading="{ show: loading, background: 'rgba(17, 17, 17, 0.5)' }" class="human-chat">
    <div class="chat-user">
      <div class="user-content">
        <img class="head-img" :src="aiUserInfo.headImg" alt="" />
        <div class="user-info">
          <div class="user-name">{{ aiUserInfo.name }}</div>
          <div class="user-desc">{{ aiUserInfo.remark }}</div>
        </div>
      </div>
      <!-- <div class="keyword-list">
        <div
          v-for="item in hotProblemKeywordList"
          :key="item.problemKeywordId"
          class="keyword-item"
          @click="handleSend(item.keyword, 9, undefined, item.problemKeywordId)"
        >
          {{ item.keyword }}
        </div>
      </div> -->
    </div>
    <div ref="containerRef" class="container">
      <div style="padding: 12px 0; min-height: 200px">
        <template v-for="item in messages" :key="item.id">
          <MessageItem :data="item" :aiHead="aiUserInfo.headSmallImg" @send="handleSend" />
        </template>
        <MessageItem v-if="inputingMessage" :data="{ contentType: 98 }" />
      </div>
    </div>
    <div class="footer-con">
      <div v-if="messages?.length && messages[messages.length - 1].conversationId && showEvaluate">
        <EvaluateItem
          :conversationId="messages?.[messages?.length - 1]?.conversationId"
          v-model:isTicket="isTicket"
          @success="handleEvaluateSuccess"
        />
      </div>
      <div v-if="!showEvaluate && keywordList.length" class="keyword-list">
        <div
          v-for="item in keywordList"
          :key="item.id"
          class="keyword-item"
          @click="handleKeyword(item)"
        >
          {{ item.typeName }}
        </div>
      </div>
      <div style="width: 100%" class="input-con">
        <div class="chat-input" :style="{ borderRadius: successFile.length ? '10px' : '69px' }">
          <div v-if="successFile.length" class="image-group">
            <div v-for="item in successFile" class="image-item">
              <el-image
                :key="item"
                style="height: 50px"
                fit="contain"
                :src="item"
                :preview-src-list="successFile"
              />
              <span class="delete-btn" @click="successFile = successFile.filter(i => i !== item)">
                <el-icon><CircleCloseFilled /></el-icon>
              </span>
            </div>
          </div>
          <el-input
            v-model="value"
            :placeholder="$t('CHAT.PLACEHOLDER')"
            @keydown.enter="handleSend()"
          ></el-input>
        </div>
        <div
          v-el-loading="{ show: sendLoading, background: 'rgba(32, 34, 46, 0.5)' }"
          class="btn-group"
        >
          <el-upload
            ref="uploadRef"
            accept="image/*"
            :action="uploadUrl"
            :before-upload="beforeUpload"
            :headers="uploadHeader"
            :limit="5"
            :on-error="handleUploadError"
            :on-success="handleUploadSuccess"
            :show-file-list="false"
            :on-exceed="handleExceed"
            multiple
          >
            <div class="btn-item">
              <img src="@/assets/images/chat/file.png" alt="" /></div
          ></el-upload>
          <div class="btn-item" @click="handleSend()">
            <img src="@/assets/images/chat/send.png" alt="" />
          </div>
        </div>
      </div>
    </div>
    <div v-if="showBottom" class="to-down" @click="handleDown">
      <el-icon><CaretBottom /></el-icon>
    </div>
    <KeywordPanel v-if="choosedKeyword" :keyword="choosedKeyword" @clear="handleKeyword(null)" />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import debounce from 'lodash-es/debounce'
import dayjs from 'dayjs'
import { storeToRefs } from 'pinia'
import { CaretBottom, Link, Position } from '@element-plus/icons-vue'
import { BASE_URL, WS_URL } from '@/config'
import { getMessageList, sendAIIm, updateReadStatus, getCsKeywordVOList } from '@/server/api/chat'
import useWs from '@/utils/useWs'
import aiHeadImg from '@/assets/images/chat/ai_head.png'
import aiHeadSmallImg from '@/assets/images/chat/ai_head_small.png'
import { CircleCloseFilled } from '@element-plus/icons-vue'
import Cookies from 'js-cookie'
import { useCurrentUserInfoStore } from '@/stores/get-current-user-info'
import { randomName, randomPhone } from './util'
import MessageItem from './MessageItem.vue'
import EvaluateItem from './EvaluateItem.vue'
import KeywordPanel from './KeywordPanel.vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'

const props = defineProps({
  isShow: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['changeType'])
const isInit = ref(true)
const userStore = useCurrentUserInfoStore()

const { userInfo } = storeToRefs(userStore)
const { t } = useI18n()

const token = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
const defaultAiDesc = t('CHAT.USER_DESC')
const aiUserInfo = ref({
  headImg: aiHeadImg,
  headSmallImg: aiHeadSmallImg,
  name: '',
  remark: defaultAiDesc
})
const containerRef = ref()
const showBottom = ref(false)
const showEvaluate = ref(false)
const isTicket = ref(false)
const loading = ref(false)
const total = ref(0)
const messages = ref([])
const choosedKeyword = ref(null)
const keywordList = ref([])
const hotProblemKeywordList = ref([])
const allProblemKeywordList = ref([])
const uploadHeader = {
  'U-Auth-Token': token
}
const uploadUrl = `${BASE_URL}uploadFile`

// 是否正在输入
const inputingMessage = ref(false)
let inputingTimer = null
const handleSetInputing = () => {
  inputingTimer && clearTimeout(inputingTimer)
  inputingMessage.value = true
  inputingTimer = setTimeout(() => {
    inputingMessage.value = false
  }, 20000)
}

const handleClearInputing = () => {
  clearTimeout(inputingTimer)
  inputingMessage.value = false
  inputingTimer = null
}

// 滚动条滑动到最底部
const handleDown = async () => {
  if (!containerRef.value) return
  containerRef.value.scrollTop = containerRef.value?.scrollHeight
}

// 关键字
const handleGetKeywordList = async () => {
  const { code, data } = await getCsKeywordVOList()
  if (code !== '0000') return
  keywordList.value = data
}
handleGetKeywordList()

const handleKeyword = item => {
  choosedKeyword.value = item
}

watch(
  () => props.isShow,
  () => {
    handleKeyword(null)
  }
)

// 获取旧的消息，可翻页
let asyncTimer = null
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
const { ws, initWs, changeUrl } = useWs({
  useHeartSend: true,
  onMessage: async event => {
    try {
      const data = JSON.parse(event.data)
      switch (data.type) {
        case 'touristToken':
          // 游客登录会返回token
          localStorage.setItem('VEBSON_PRO_CHAT_TOKEN', data.content)
          const loginToken = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
          changeUrl(
            WS_URL +
              `vebson/ws/message/V3?userType=0&token=${loginToken ? loginToken : data.content}`
          )
          if (messages.value.length === 0) {
            await handleGetMessage()
            // 获取旧的消息，然后滚动条滑动到最底部
            setTimeout(() => {
              handleDown()
            }, 200)
          }
          // !loginToken && handleCheckIsShowWhatsappLogin()
          break
        case 'kefu_ai_info':
          // 客服的信息
          if (data.content) {
            const content = JSON.parse(data.content)
            aiUserInfo.value = {
              headImg: content.aiHalfIcon || aiHeadImg,
              headSmallImg: content.aiHeadIcon || aiHeadSmallImg,
              name: content.aiName,
              remark: content.remark || defaultAiDesc
            }
          }
          break
        case 'kefu_message_type':
          // 消息接收
          if (data.content) {
            const content = JSON.parse(data.content)
            setTimeout(() => {
              // 特殊判断如果是欢迎语，但是messages.value有值则忽略
              if (messages.value.length > 0 && content.senderId === '-1') return

              if (isInit.value) {
                showEvaluate.value = true
                isInit.value = false
              }
              messages.value = [...messages.value, JSON.parse(data.content)]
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
                  handleClearInputing()
                }, 200)
              }
            }, 500)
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
          messages.value = [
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
        case 'problem_keyword_hot':
          if (data.content) {
            const content = JSON.parse(data.content)
            hotProblemKeywordList.value = content
          }
          break
        case 'problem_keyword_all':
          if (data.content) {
            const content = JSON.parse(data.content)
            allProblemKeywordList.value = content
          }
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
const successFile = ref([])
const sendLoading = ref(false)
let pendingReadMessage = [] // 待读消息
const handleSend = async (str, contentType = 1, problemId, problemKeywordId) => {
  const v = str || value.value
  if (sendLoading.value || !v) return
  try {
    if (sendLoading.value || !v) return
    sendLoading.value = true
    const { code, data } = await sendAIIm({
      contentType: contentType,
      content: v,
      problemId,
      problemKeywordId,
      fileList: successFile.value.length ? successFile.value : undefined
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
        senderType: 0,
        fileList: successFile.value
      }
    ]
    const t = setTimeout(() => {
      const vIndex = messages.value?.findIndex(item => item.id === data.messageId)
      vIndex !== -1 && (messages.value[vIndex].readStatus = true)
    }, 2000)
    pendingReadMessage.push(t)
    total.value = total.value + 1
    value.value = ''
    successFile.value = []
    handleSetInputing()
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
const beforeUpload = file => {
  // 限制文件数量不能超过5个
  if (successFile.value.length >= 5) {
    ElMessage({
      message: 'You can only upload up to 5 files',
      type: 'error'
    })
    return false
  }
  // 限制文件大小不超过15M
  if (file.size / 1024 / 1024 > 15) {
    ElMessage({
      message: 'File size cannot exceed 15MB',
      type: 'error'
    })
    return false
  }
  loading.value = true
  return true
}
const handleExceed = files => {
  ElMessage({
    message: 'You can only upload up to 5 files',
    type: 'error'
  })
}
//  文件上上传成功
const handleUploadSuccess = (res, file) => {
  loading.value = false
  if (res.code === '0000' && res.data) {
    successFile.value.push(res.data)
    // handleSend(res.data, file.raw.type && file.raw?.type.indexOf('video') > -1 ? 4 : 2)
  }
}

const handleUploadError = () => {
  loading.value = false
}

// 评价完成
const handleEvaluateSuccess = async type => {
  showEvaluate.value = false
  isTicket.value = false
}

// 判断用户信息，登录的时候同步游客消息内容
watch(
  () => userInfo.value,
  () => {
    const loginToken = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
    if (userInfo.value?.username) {
      ws?.value?.send(
        JSON.stringify({
          type: 'userLogin',
          content: JSON.stringify({
            userType: 0,
            token: loginToken
          })
        })
      )
    }
  }
)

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

onMounted(async () => {
  const loginToken = Cookies.get('VEBSON_PROP_TRADER_TOKEN')
  if (loginToken) {
    // 已登录
    // 如果ws有token，则绑定
    initWs(WS_URL + `vebson/ws/message/V3?userType=0&token=${loginToken}`)
    await handleGetMessage()
  } else {
    // local取不到token就生成用户名
    const token = localStorage.getItem('VEBSON_PRO_CHAT_TOKEN')
    if (token) {
      initWs(WS_URL + `vebson/ws/message/V3?userType=0&token=${token}`)
    } else {
      const userName = randomName()
      const phone = randomPhone()
      initWs(WS_URL + `vebson/ws/message/V3?userType=0&userName=${userName}&phone=${phone}`)
    }
  }
  // 获取旧的消息，然后滚动条滑动到最底部
  setTimeout(() => {
    handleDown()
  }, 200)
  containerRef.value?.removeEventListener('scroll', handleScroll)
  containerRef.value?.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  containerRef.value?.removeEventListener('scroll', handleScroll)
  ws?.value.close?.()
  pendingReadMessage.forEach(item => {
    clearTimeout(item.t)
  })
  pendingReadMessage = []
  handleClearInputing()
  clearTimeout(asyncTimer)
})
</script>

<style lang="scss" scoped>
.human-chat {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
}

.chat-user {
  padding: 28px 14px 0;

  .user-content {
    display: flex;
    height: 92px;
    padding: 19px 0 0 16px;
    background: linear-gradient(
      244.3deg,
      rgb(255 255 255 / 8%) 5.68%,
      rgb(255 255 255 / 4%) 66.25%
    );
    border-radius: 17.5px;
    border: 0.5px solid;
    border-image-source: linear-gradient(
      180deg,
      rgb(255 255 255 / 46%) 0%,
      rgb(255 255 255 / 3%) 100%
    );
    gap: 20px;

    .head-img {
      height: 96px;
      transform: translateY(-42px);
    }

    .user-info {
      margin-top: -10px;
      line-height: 1.5;

      .user-name {
        position: relative;
        width: max-content;
        font-family: Poppins;
        font-size: 16px;
        font-weight: 700;
        font-style: bold;
        letter-spacing: 0%;
        text-transform: capitalize;
        padding-right: 12px;

        &::after {
          position: absolute;
          right: 0;
          bottom: 7px;
          width: 6px;
          height: 6px;
          content: '';
          border-radius: 50%;
          background-color: $success-color;
          box-shadow: 0 0 0 2px rgba($success-color, 0.2);
        }
      }

      .user-desc {
        font-family: Poppins;
        font-size: 12px;
        font-weight: 300;
        font-style: light;
        letter-spacing: 0%;
      }
    }
  }

  .keyword-list {
    display: flex;
    align-items: center;
    padding: 10px 0 5px;
    gap: 5px;
    overflow-x: auto;

    .keyword-item {
      padding: 2px 10px;
      background: linear-gradient(
        244.3deg,
        rgb(255 255 255 / 8%) 5.68%,
        rgb(255 255 255 / 4%) 66.25%
      );
      color: #fff;
      border-radius: 15px;
      cursor: pointer;
      white-space: nowrap;
    }
  }
}

.container-con {
  flex: 1;
}

.container {
  flex: 1;
  padding: 0 12px;
  overflow-y: auto;
}

.footer-con {
  position: relative;

  .keyword-list {
    display: flex;
    align-items: center;
    padding: 10px 5px 5px;
    gap: 5px;
    overflow-x: auto;

    .keyword-item {
      padding: 2px 10px;
      background: linear-gradient(
        244.3deg,
        rgb(255 255 255 / 8%) 5.68%,
        rgb(255 255 255 / 4%) 66.25%
      );
      color: #fff;
      border-radius: 15px;
      cursor: pointer;
      white-space: nowrap;
    }
  }

  .input-con {
    display: flex;
    align-items: center;
    gap: 14px;
    background-color: #202224;
    padding: 16px 18px;

    .chat-input {
      min-height: 42px;
      background-color: #363739;
      border-radius: 10px;
      overflow: hidden;
      flex: 1;

      :deep(.el-input__wrapper) {
        border-radius: 0;
        background-color: transparent;
        box-shadow: none !important;
        height: 42px;

        input {
          color: #fff;
        }
      }

      .image-group {
        max-height: 80px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        align-items: center;

        .image-item {
          position: relative;
          display: inline-block;
          margin: 0 auto;
          text-align: center;
          margin-bottom: 5px;

          .delete-btn {
            position: absolute;
            top: 50%;
            right: -20px;
            transform: translateY(-50%);
            cursor: pointer;
          }
        }
      }
    }

    .btn-group {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 32px;
      min-height: unset !important;

      .btn-item {
        width: 32px;
        cursor: pointer;

        img {
          width: 100%;
        }
      }
    }
  }
}

.to-down {
  position: absolute;
  right: 15px;
  bottom: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  color: #333;
  cursor: pointer;
  background-color: rgb(255 255 255 / 80%);
  border-radius: 50%;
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
