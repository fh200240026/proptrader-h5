<template>
  <div class="my-tickets">
    <sub-page-layout :title="t('ME.PERSONAL_CENTER.MY_TICKETS.TITLE')">
      <div class="my-tickets-content-container" v-pseudo-class:before="'gradient-bg-header'">
        <div
          class="tickets-list"
          v-loading="myTicketsLoading && !loadingMore"
          v-no-data="noListData"
        >
          <div
            class="ticket-item"
            v-for="ticket in ticketsList"
            :key="ticket.requestNo"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <div class="ticket-header">
              <div class="request-number">
                <span class="label">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.REQUEST_NUMBER') }}:</span>
                <span class="value">{{ ticket.requestNo }}</span>
              </div>
              <div
                class="status"
                :class="ticket.state === TICKET_STATE.UNPROCESSED ? 'unprocessed' : 'processed'"
              >
                {{ TICKET_STATE_TEXT[ticket.state] }}
              </div>
            </div>
            <div class="ticket-content">
              <div class="description">
                <div class="label">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.DESCRIPTION') }}:</div>
                <div class="value">{{ ticket.describe }}</div>
              </div>
              <div class="reply">
                <div class="label">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.REPLY_CONTENT') }}:</div>
                <div class="value">{{ ticket.replyContent }}</div>
              </div>
              <div class="create-time">
                <div class="label">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.CREATE_TIME') }}:</div>
                <div class="value">{{ ticket.createTime }}</div>
              </div>
            </div>
          </div>
          <!-- 加载更多指示器 -->
          <load-more
            :loading="loadingMore"
            :has-more="hasMore"
            :on-load="handleLoadMore"
            :is-show-no-more="false"
          />
        </div>
      </div>
      <div class="add-button">
        <van-button type="primary" block @click="handleAdd" :loading="addLoading">
          {{ t('ME.PERSONAL_CENTER.MY_TICKETS.ADD') }}
        </van-button>
      </div>
    </sub-page-layout>

    <!-- 添加工单弹窗 -->
    <info-dialog
      v-model="showAddDialog"
      :title="t('ME.PERSONAL_CENTER.MY_TICKETS.ADD_TICKET')"
      :show-actions="true"
      :loading="addLoading"
      type="short"
      :height="280"
      @confirm="handleAddConfirm"
      @cancel="showAddDialog = false"
      :confirm-text="t('ME.PERSONAL_CENTER.MY_TICKETS.ADD_TICKET_CONFIRM')"
    >
      <div class="add-ticket-form">
        <div class="form-item">
          <div class="label">{{ t('ME.PERSONAL_CENTER.MY_TICKETS.DESCRIPTION') }}</div>
          <van-field
            v-model="ticketForm.description"
            type="textarea"
            :placeholder="t('ME.PERSONAL_CENTER.MY_TICKETS.ADD_TICKET_DESCRIPTION')"
            rows="3"
            class="description-input"
          />
        </div>
      </div>
    </info-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import LoadMore from '@/components/common/LoadMore.vue'
import { ROUTES } from '@/constants/routes'
import { storeToRefs } from 'pinia'
import { useMyTicketsStore } from '@/stores/my-tickets'
import { TICKET_STATE, TICKET_STATE_TEXT } from '@/constants/enums'
import { useI18n } from 'vue-i18n'
import InfoDialog from '@/components/common/InfoDialog.vue'
import { showToast } from 'vant'

const router = useRouter()
const myTicketsStore = useMyTicketsStore()
const { loading: myTicketsLoading } = storeToRefs(myTicketsStore)
const currentPage = ref(1)
const pageSize = ref(5)
const loadingMore = ref(false)
const addLoading = ref(false)
const { t } = useI18n()

// 本地维护列表数据和分页信息
const ticketsList = ref([])
const dataCount = ref(0)

// 是否有更多数据
const hasMore = computed(() => {
  return ticketsList.value.length < dataCount.value
})

// 已读工单
const handleReadTicket = ticketId => {
  myTicketsStore.readTicket(ticketId)
}

// 获取工单列表数据
const fetchTicketsList = async (isLoadMore = false) => {
  try {
    if (isLoadMore) {
      loadingMore.value = true
    }
    const result = await myTicketsStore.fetchMyTickets({
      page: currentPage.value,
      limit: pageSize.value
    })

    // 更新总数据条数
    dataCount.value = result.dataCount
    if (result.list.length) {
      result.list.forEach(item => {
        handleReadTicket(item.ticketId)
      })
    }

    // 处理数据合并
    if (isLoadMore) {
      ticketsList.value = [...ticketsList.value, ...result.list]
    } else {
      ticketsList.value = result.list
    }
  } finally {
    if (isLoadMore) {
      loadingMore.value = false
    }
  }
}

const noListData = computed(() => {
  return ticketsList.value.length === 0 && myTicketsLoading.value === false
})

// 加载更多
const handleLoadMore = async () => {
  if (loadingMore.value || !hasMore.value) return
  currentPage.value++
  await fetchTicketsList(true)
}

// 添加工单相关的响应式变量
const showAddDialog = ref(false)
const ticketForm = ref({
  description: ''
})

// 修改处理添加按钮点击
const handleAdd = () => {
  showAddDialog.value = true
}

// 处理添加确认
const handleAddConfirm = async () => {
  if (!ticketForm.value.description) {
    showToast(t('ME.PERSONAL_CENTER.MY_TICKETS.MESSAGES.REQUIRED.DESCRIPTION'))
    return
  }

  addLoading.value = true
  try {
    await myTicketsStore.addTicket({
      description: ticketForm.value.description
    })
    showToast(t('ME.PERSONAL_CENTER.MY_TICKETS.MESSAGES.SUCCESS.CREATED'))
    showAddDialog.value = false
    ticketForm.value.description = ''
    // 重新获取列表
    currentPage.value = 1
    await fetchTicketsList()
  } finally {
    addLoading.value = false
  }
}

// 组件挂载时获取数据
onMounted(() => {
  fetchTicketsList()
})
</script>

<style lang="scss" scoped>
.my-tickets {
  position: relative;
  height: 100%;

  .my-tickets-content-container {
    height: calc(100% - var(--van-nav-bar-height) - 60px);
    margin: 10px 20px 25px;
    overflow: hidden;
  }

  //   .my-tickets-wrapper {
  // position: relative;
  // display: flex;
  // flex-direction: column;
  // padding: 20px 10px;
  // background: $bg-dark-4;
  // border-radius: 30px;
  // overflow: hidden;

  // .my-tickets-wrapper {
  //   position: relative;
  //   z-index: 1;
  //   display: flex;
  //   flex-direction: column;
  //   gap: 25px;
  // }

  .tickets-list {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 20px 10px;
    background: rgb(255 255 255 / 6%);
    gap: 25px;
    border-radius: 12px;
    overflow: hidden auto;

    .ticket-item {
      position: relative;
      display: flex;
      flex-direction: column;

      // width: 315px;
      width: 100%;
      margin: 0 auto;
      padding: 4px;
      border-radius: 12px;

      .ticket-header {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 12px 16px 0;

        .request-number {
          display: flex;
          flex-direction: column;

          .label {
            color: $text-gray-4;
            font-size: 14px;
            margin-bottom: 4px;
          }

          .value {
            color: $text-white-0;
            font-family: $font-family-bold;
            font-size: 14px;
          }
        }

        .status {
          position: absolute;
          top: 20px;
          right: 12px;
          padding: 4px 12px;
          font-size: 12px;
          text-align: right;
          border-radius: 8px;

          &.unprocessed {
            //   background: $primary-color;
            //   color: $text-white-0;
            background: rgb(242 255 248 / 10%);
            border: 1px solid $primary-color;
            color: $primary-color;
          }

          &.processed {
            //   background: $success-color;
            //   color: $text-white-0;
            background: rgb(242 255 248 / 10%);
            border: 1px solid $success-color;
            color: $success-color;
          }
        }
      }

      .ticket-content {
        padding: 15px 8px;

        .description,
        .reply,
        .create-time {
          margin-bottom: 8px;
          padding: 8px 16px;
          background: rgb(255 255 255 / 10%);
          border-radius: 8px;

          .label {
            color: $text-gray-4;
            font-size: 13px;
            margin-bottom: 4px;
          }

          .value {
            color: $text-white-0;

            //   font-family: $font-family-bold;
            font-size: 14px;
            line-height: 1.4;
            word-break: break-all;
          }
        }

        .create-time {
          margin-bottom: 0;
        }
      }
    }
  }

  .add-button {
    width: 315px;
    margin: 20px auto 0;

    :deep(.van-button) {
      height: 44px;
      background: $primary-color;
      border: none;
      border-radius: 10px;
      color: $text-white-0;
      font-family: $font-family-bold;
      font-size: 16px;
    }
  }
}

.add-ticket-form {
  .form-item {
    position: relative;
    padding: 15px;
    border-radius: 8px;

    // border: 1px solid #ffb58a;
    border: 1px solid $primary-light-blue;

    .label {
      position: relative;
      color: $text-black-2;
      font-size: 13px;
      line-height: 15px;
    }

    .description-input {
      position: relative;
      padding: 8px 0;

      :deep(.van-field__control) {
        color: $text-black-2;
        font-family: $font-family-bold;
        font-size: 14px;
        line-height: 16px;
        resize: none;

        &::placeholder {
          color: $text-gray-1;
          font-family: $font-family-normal;
        }
      }
    }
  }
}
</style>
