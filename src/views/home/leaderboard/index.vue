<template>
  <div class="leaderboard">
    <sub-page-layout :title="t('LEADERBOARD.TITLE')">
      <div class="content-container" v-pseudo-class:before="'gradient-bg-header'">
        <!-- 账户选择 -->
        <div class="account-filter">
          <van-button
            block
            class="all-btn"
            :class="{ active: activeAmount === 'all' }"
            @click="handleAmountSelect('all')"
          >
            {{ t('LEADERBOARD.ALL') }}
          </van-button>
          <div
            class="amount-list"
            v-option-group="{
              value: activeAmount,
              onChange: handleAmountSelect
            }"
          >
            <div
              v-for="amount in amounts"
              :key="amount"
              class="option"
              :class="{ active: activeAmount === amount }"
              :data-option="amount"
            >
              {{ amount }}
            </div>
          </div>
        </div>

        <!-- 排行榜展示 -->
        <div class="rank-board">
          <div class="date">{{ currentDate }}</div>
          <div class="top-three">
            <div class="rank-item second">
              <van-image
                class="avatar"
                round
                :src="yaAvatar"
                error-icon="photo"
                loading-icon="photo"
              />
              <div class="name">{{ topThreeData[1]?.name || '-' }}</div>
            </div>
            <div class="rank-item first">
              <van-image
                class="avatar"
                round
                :src="guanAvatar"
                error-icon="photo"
                loading-icon="photo"
              />
              <div class="name">{{ topThreeData[0]?.name || '-' }}</div>
            </div>
            <div class="rank-item third">
              <van-image
                class="avatar"
                round
                :src="jiAvatar"
                error-icon="photo"
                loading-icon="photo"
              />
              <div class="name">{{ topThreeData[2]?.name || '-' }}</div>
            </div>
          </div>
        </div>

        <!-- 详细列表 -->
        <div class="rank-list" v-loading="loading">
          <div
            v-for="item in leaderboardData"
            :key="item.ranking"
            class="rank-card"
            v-pseudo-class:before="'gradient-border-3_2'"
          >
            <div class="card-header">NO.{{ item.ranking }}</div>
            <van-cell-group inset>
              <van-cell :title="t('LEADERBOARD.NAME')" :value="item.name" />
              <van-cell :title="t('LEADERBOARD.PROFIT')" :value="_formatMoney(item.profit)" />
              <van-cell :title="t('LEADERBOARD.EQUITY')" :value="_formatMoney(item.equity)" />
              <van-cell
                :title="t('LEADERBOARD.ACCOUNT_SIZE')"
                :value="_formatMoney(item.accountSize)"
              />
              <van-cell :title="t('LEADERBOARD.GAIN')" :value="_formatPercent(item.gain)" />
              <van-cell :title="t('LEADERBOARD.COUNTRY')">
                <template #value>
                  <span class="country">
                    <span
                      :class="['flag-icon', `flag-icon-${item.country.code.toLowerCase()}`]"
                    ></span>
                    {{ item.country.code.toUpperCase() }}
                  </span>
                </template>
              </van-cell>
            </van-cell-group>
          </div>
        </div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAccountPriceStore } from '@/stores/account-price'
import { useLeaderboardStore } from '@/stores/leaderboard'
import { storeToRefs } from 'pinia'
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { _formatMoney, _formatPercent } from '@/utils'

const { t, locale } = useI18n()

// 使用 new URL 导入图片
const yaAvatar = new URL('@/assets/images/ya@2x.png', import.meta.url).href
const guanAvatar = new URL('@/assets/images/guan@2x.png', import.meta.url).href
const jiAvatar = new URL('@/assets/images/ji@2x.png', import.meta.url).href

const accountPriceStore = useAccountPriceStore()
const leaderboardStore = useLeaderboardStore()

// 从 store 中获取响应式状态
const { leaderboardData, loading, activeAmount } = storeToRefs(leaderboardStore)

// 获取金额选项
const amounts = computed(() => {
  if (!accountPriceStore.accountPriceData?.options) return []
  return accountPriceStore.accountPriceData.options.map(option => option.key)
})

// 获取当前日期
const currentDate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString(locale.value, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
})

// 获取前三名数据
const topThreeData = computed(() => {
  return leaderboardData.value.slice(0, 3)
})

// 处理金额选择
const handleAmountSelect = amount => {
  leaderboardStore.setActiveAmount(amount)
}

// 页面加载时获取数据
onMounted(async () => {
  await accountPriceStore.refreshAccountPriceData()
  await leaderboardStore.fetchLeaderboardData()
})
</script>

<style lang="scss" scoped>
.leaderboard {
  height: 100%;
  background: linear-gradient(180deg, #000 0%, $bg-dark-1 100%);
}

.content-container {
  display: flex;
  flex-direction: column;
  margin: 10px 20px 25px;
  padding: 0 10px;
  border-radius: 12px;
  background: $bg-dark-4;
}

.nav-bar {
  background: transparent;

  :deep(.van-nav-bar__title) {
    color: #fff;
  }

  :deep(.van-icon) {
    color: #fff;
  }
}

.account-filter {
  padding: 16px 0 0;

  :deep(.van-button__text) {
    font-family: $font-family-bold;
    font-size: 14px;
  }

  .all-btn {
    background: #fff;
    border-radius: 10px;
    margin-bottom: 12px;
    color: #000;
    border: none;

    :deep(span) {
      font-family: $font-family-bold;
      font-size: 14px;
    }

    &.active {
      background: $primary-color-2;
      border-color: $primary-color-2;
      color: $text-white-0;
    }
  }

  .amount-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;

    .option {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 44px;
      background: #fff;
      color: $text-black-1;
      border: 1px solid rgb(255 255 255 / 20%);
      border-radius: 8px;
      font-family: $font-family-bold;
      font-size: 14px;
      transition: all var(--transition-duration) ease;

      &.active {
        background: $primary-color-2;
        color: $text-white-0;
        border-color: $primary-color-2;
      }
    }

    .van-button {
      display: none;
    }
  }
}

.rank-board {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 260px;
  margin: 25px 0;
  background: url('@images/bg_rank.webp') 100% no-repeat;
  color: #fff;
  background-size: 100% 100%;
  border-radius: 12px;
  overflow: hidden;

  .date {
    color: #74d3ff;
    font-family: Roboto;
    font-style: italic;
    font-size: 24px;
    font-weight: 900;
    text-align: center;
  }

  .top-three {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    gap: 12px;

    .rank-item {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 85px;
      padding: 30px 10px 10px;

      // background: #fff;
      border-radius: 12px 12px 0 0;

      &.first {
        height: 200px;

        .name {
          margin-top: -10px;
        }

        // background: url('@images/first@2x.png') 100% no-repeat;
        // background-size: 100% 100%;
      }

      &.second {
        height: 200px;

        .name {
          margin-top: 15px;
        }

        // background: url('@images/second@2x.png') 100% no-repeat;
        // background-size: 100% 100%;
      }

      &.third {
        height: 200px;

        .name {
          margin-top: 15px;
        }

        // background: url('@images/third@2x.png') 100% no-repeat;
        // background-size: 100% 100%;
      }

      .avatar {
        width: 58px;
        height: 58px;
        margin: 15px 0 8px;

        img {
          display: none;
        }
      }

      .name {
        display: -webkit-box;
        color: #fff;
        font-family: $font-family-bold;
        font-size: 12px;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        word-break: break-all;
        line-height: 14px;
        max-width: 100%;
        text-align: center;
      }
    }
  }
}

.rank-list {
  .rank-card {
    position: relative;
    margin-bottom: 20px;

    // background: url('@/assets/images/bg_NO.1@2x.png') 100% no-repeat;
    // background-size: 100% 100%;
    border-radius: 12px;
    overflow: hidden;

    .card-header {
      display: flex;
      justify-content: center;
      align-items: center;
      width: calc(100% - 8px);
      height: 50px;
      margin: 4px;
      background: #fff;
      color: $primary-color;
      font-family: $font-family-bold;
      font-size: 16px;
      border-radius: 12px 12px 0 0;
    }

    :deep(.van-cell-group) {
      background-color: transparent;
      overflow: hidden;

      &.van-cell-group--inset {
        margin: 7px 5px 15px;
        padding: 0;
      }
    }

    :deep(.van-cell) {
      position: relative;
      display: flex;
      align-items: center;
      padding: 12px 16px;
      background: $bg-dark-3;
      color: #fff;
      min-height: 44px;
      box-sizing: border-box;
      border-radius: 8px;
      margin-bottom: 4px;

      &::after {
        display: none;
      }

      .van-cell__title {
        flex: none;
        width: 100px;
        color: #fff;
        font-size: 14px;
      }

      .van-cell__value {
        flex: 1;
        color: #fff;
        font-size: 14px;
        text-align: right;

        span {
          font-family: $font-family-bold;
        }
      }
    }

    .country {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 6px;

      .flag-icon {
        width: 16px;
        height: 16px;
        border-radius: 2px;
      }
    }
  }
}
</style>
