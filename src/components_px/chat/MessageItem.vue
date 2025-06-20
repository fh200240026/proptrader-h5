<template>
  <el-divider v-if="item.contentType === 100">{{ $t('CHAT.closed') }}</el-divider>
  <div
    v-if="![99, 100].includes(item.contentType)"
    :class="`message-item ${item.senderType === 1 ? ' left' : ''}`"
  >
    <img
      v-if="item.senderType === 1"
      src="/logo-v-color.png"
      :style="{ width: '30px', marginRight: '10px', marginBottom: '30px' }"
    />
    <div class="message-container">
      <div class="message-name">{{ item.senderName }}</div>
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
        </div>
        <div :style="{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px' }">
          <span :class="`dot ${item.readStatus ? ' is-read' : ''}`"></span>
          <div class="message-time">
            {{
              item.createTimeStamp
                ? dayjs(Number(item.createTimeStamp)).format('YYYY-MM-DD HH:mm:ss')
                : item.createTime
            }}
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import dayjs from 'dayjs'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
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
  align-items: flex-end;
  margin-bottom: 12px;
  position: relative;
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
      padding: 8px 12px;
      border-radius: 8px;
      background-color: #d9fdd3;
      box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
      color: #333;
      width: max-content;
      white-space: pre-wrap;
      word-break: break-all;
      max-width: 100%;
      font-size: 12px;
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
        background-color: #fff;
        color: #333;
      }
    }
    .dot {
      display: none;
    }
  }
}
</style>
