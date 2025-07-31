<template>
  <div v-if="item.contentType === 100" style="text-align: center">{{ $t('CHAT.closed') }}</div>
  <div v-if="item.contentType === 98" class="message-item left">
    <img
      :src="props.aiHead"
      class="head-img"
      :style="{
        marginRight: '8px'
      }"
    />
    <div class="message-container">
      <div class="message-content">
        <InputLoading />
      </div>
    </div>
  </div>
  <div
    v-if="![98, 99, 100].includes(item.contentType)"
    :class="`message-item ${[1, 2, 3].includes(item.senderType) ? ' left' : ''}`"
  >
    <img
      v-if="[1, 2, 3].includes(item.senderType)"
      :src="props.aiHead"
      class="head-img"
      :style="{
        marginRight: '8px'
      }"
    />
    <div class="message-container">
      <template v-if="item.contentType === 7">
        <div :style="{ fontSize: '12px', marginBottom: '5px' }">{{ $t('CHAT.hotQuestion') }}</div>
        <div v-for="li in item.content" :key="li.problemId">
          <a @click="() => handleSend(li.problemTitle, 6, li.problemId)">{{ li.problemTitle }}</a>
        </div>
      </template>
      <template v-if="item.contentType !== 7">
        <div
          class="message-content"
          :style="{
            padding: [2, 4].includes(item.contentType) ? '10px' : '',
            borderRadius: [2, 4].includes(item.contentType) ? '10px' : ''
          }"
        >
          <div v-if="item.fileList?.length" class="message-image-group">
            <div v-for="img in item.fileList" :key="img" style="margin-bottom: 5px">
              <el-image style="width: 150px" :src="img" :preview-src-list="item.fileList" />
            </div>
          </div>
          <span v-if="![2, 4].includes(item.contentType)">{{ item.content }}</span>
          <el-image
            v-if="item.contentType === 2"
            style="width: 200px"
            :src="item.content"
            :preview-src-list="[item.content]"
          />
          <video
            v-if="item.contentType === 4"
            :style="{ width: '200px', borderRadius: '10px' }"
            :src="item.content"
            controls
          />
          <div v-if="item.contentType === 8 && item.probleList?.length" style="margin-top: 10px">
            <div class="problem-title">{{ $t('CHAT.PROBLEM_LIST_TIP') }}</div>
            <div
              v-for="item in item.probleList"
              :key="item.problemId"
              class="problem-item"
              @click="handleSend(item.problemTitle, 6, item.problemId)"
            >
              {{ item.problemTitle }}
              <el-icon class="arrow-icon"><ArrowRightBold /></el-icon>
            </div>
          </div>
          <img
            v-if="item.readStatus && item.senderType === 0"
            class="read-img"
            src="@/assets/images/chat/read.png"
            alt=""
          />
        </div>
        <!-- <div :style="{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px' }">
          <span :class="`dot ${item.readStatus ? ' is-read' : ''}`"></span>
          <div class="message-time">
            {{
              item.createTimeStamp
                ? dayjs(Number(item.createTimeStamp)).format('YYYY-MM-DD HH:mm:ss')
                : item.createTime
            }}
          </div>
        </div> -->
      </template>
    </div>
    <img
      v-if="item.senderType === 0"
      :src="defaultUserAvatar"
      class="head-img"
      :style="{
        marginLeft: '8px'
      }"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import defaultAvatar from '@/assets/images/chat/ai_head_small.png'
import defaultUserAvatar from '@/assets/images/chat/user_head_small.png'
import InputLoading from './InputLoading.vue'
import { ArrowRightBold } from '@element-plus/icons-vue'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  },
  aiHead: {
    type: String,
    default: defaultAvatar
  }
})

const emit = defineEmits(['send'])

const item = computed(() => props.data)

const handleSend = (title, key, id) => {
  emit('send', title, key, id)
}
</script>

<style lang="scss" scoped>
.message-item {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
  position: relative;
  .head-img {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    border-radius: 50%;
  }
  .message-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    flex: 1;
    overflow: hidden;
    .message-name {
      font-size: 12px;
      color: #68737d;
      margin-bottom: 4px;
    }
    .message-content {
      padding: 11px 20px 11px 12px;
      border-radius: 10px;
      background-color: #7d7d7d;
      box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
      color: #fff;
      width: max-content;
      white-space: pre-wrap;
      word-break: break-all;
      font-family: Poppins;
      font-weight: 400;
      font-style: Regular;
      font-size: 15px;
      line-height: 22px;
      letter-spacing: 0px;
      border-bottom-right-radius: 0;
      position: relative;
      max-width: 65%;
      .read-img {
        position: absolute;
        right: 4px;
        bottom: 2px;
        height: 10px;
      }
      .problem-title {
        color: #ccc;
        font-size: 12px;
        padding: 10px 0 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }
      .problem-item {
        cursor: pointer;
        padding: 10px 0px 10px 15px;
        min-height: 32px;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.2;
        position: relative;
        .arrow-icon {
          margin-left: 2px;
          font-size: 12px;
          transform: translateY(1px);
          color: $primary-color-pc;
        }
        &:hover {
          color: $primary-color-pc;
        }
        &:last-child {
          border-bottom: none;
        }
        &::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background-color: $primary-color-pc;
        }
      }
    }
    .message-time {
      font-size: 12px;
      color: #68737d;
    }
  }
  .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: #aaa;
    &.is-read {
      background-color: #e7fed7;
    }
  }
  &.left {
    justify-content: flex-start;
    .message-container {
      align-items: flex-start;
      .message-content {
        background-color: rgba(255, 255, 255, 0.1);
        border-bottom-right-radius: 10px;
        border-bottom-left-radius: 0px;
      }
    }
    .dot {
      display: none;
    }
  }
}
</style>
