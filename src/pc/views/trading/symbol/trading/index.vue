<template>
  <div class="trading-module">
    <div class="title">{{ $t('SYMBOL.TRADING.TITLE') }}</div>
    <div class="desc" v-html="$t('SYMBOL.TRADING.DESC')"></div>
    <div class="search-con">
      <img class="search-icon" :src="activedIcon" alt="" />
      <input
        v-model="searchValue"
        class="seach-input"
        :placeholder="t('SYMBOL.TRADING.SEARCH_PLACEHOLDER')"
      />
    </div>
    <el-collapse v-model="activeNames" class="collapse-con" expand-icon-position="left">
      <el-collapse-item name="1">
        <template #title="{ isActive }">
          <div :class="['title-wrapper', { 'is-active': isActive }]">
            <b>(AUD/CAD) </b> Australian Dollar vs Canadian Dollar
            <div :class="['tag-con', { 'is-active': isActive }]">
              {{ $t(`SYMBOL.TRADING.${isActive ? 'OPEN' : 'CLOSE'}`) }}
            </div>
            <span :class="['market-con', { 'is-active': isActive }]"
              >Market will Open in 13:43:38</span
            >
          </div>
        </template>
        <div class="deatil-con">
          <div class="detail-list">
            <div class="detail-title">{{ $t('SYMBOL.TRADING.Information') }}</div>
            <div class="list-con">
              <div v-for="item in leftCon" :key="item.title" class="list-item">
                <div class="left" style="width: 69.7%">{{ item.title }}</div>
                <div class="right">{{ item.value }}</div>
              </div>
              <div class="list-deatil">{{ $t('SYMBOL.TRADING.LIST_DESC') }}</div>
            </div>
          </div>
          <div class="detail-list">
            <div class="detail-title">{{ $t('SYMBOL.TRADING.Trading_Hours') }}</div>
            <div class="list-con">
              <div v-for="item in rightCon" :key="item.title" class="list-item">
                <div class="left" style="width: 69.7%">{{ item.title }}</div>
                <div class="right">{{ item.value }}</div>
              </div>
            </div>
          </div>
        </div>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import activedIcon from '@/assets/images/pc/search-actived.png'

const { t } = useI18n()

const searchValue = ref('')
const activeNames = []

const leftCon = ref([
  {
    title: t('SYMBOL.TRADING.CONTRACT_SIZE'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.MARGIN_PERCENT'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.LEVERAGE_NORMAL'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.LEVERAGE_SWING'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.COMMISSION'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.COMMISSION_TYPE'),
    value: 0
  }
])
const rightCon = ref([
  {
    title: t('SYMBOL.TRADING.MONDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.TUESDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.WEDNESDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.THURSDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.FRIDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.SATURDAY'),
    value: 0
  },
  {
    title: t('SYMBOL.TRADING.SUNDAY'),
    value: 0
  }
])
</script>

<style lang="scss" scoped>
.trading-module {
  padding: 0 229px 144px;
  .title {
    text-align: center;
    font-size: 40px;
    font-weight: bold;
    line-height: 72px;
    color: #064854;
    margin-bottom: 24px;
  }
  .desc {
    font-size: 16px;
    line-height: 28px;
    color: #333333;
    margin-bottom: 28px;
  }

  .search-con {
    width: 100%;
    height: 64px;
    display: flex;
    align-items: center;
    background-color: #fff;
    color: #333;
    border-radius: 10px;
    transition: all 0.3s;
    position: relative;
    margin-bottom: 44px;
    .search-icon {
      height: 28px;
      padding: 0 24px;
    }
    .seach-input {
      flex: 1;
      background-color: transparent;
      border: none;
      color: #333;
      outline: unset;
      font-size: 20px;
      height: 100%;
      &::placeholder {
        color: rgba(51, 51, 51, 0.5);
      }
    }
  }
  .collapse-con {
    box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.2);
    :deep(.el-collapse-item__header) {
      height: 92px;
      gap: 20px;
      padding: 0 32px;
    }
    :deep(.el-collapse-item__wrap) {
      background: #f2f2f2;
      padding: 24px;
      .el-collapse-item__content {
        padding-bottom: 0;
      }
    }
    .title-wrapper {
      display: flex;
      align-items: center;
      font-weight: 500;
      font-size: 16px;
      .tag-con {
        background: rgba(2, 199, 180, 0.15);
        box-sizing: border-box;
        border: 1px solid #02c7b4;
        color: #02c7b4;
        border-radius: 8px;
        font-size: 14px;
        font-weight: bold;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 20px;
        margin-left: 16px;
        margin-right: 12px;
        &.is-active {
          border-color: #ff3548;
          color: #ff3548;
          background: rgba(255, 53, 72, 0.15);
        }
      }
      .market-con {
        font-size: 14px;
        font-weight: 800;
        color: #02c7b4;
        &.is-active {
          border-color: #ff3548;
        }
      }
    }
    .deatil-con {
      display: flex;
      align-items: center;
      gap: 32px;
      .detail-list {
        flex: 1;
        .detail-title {
          font-size: 20px;
          font-weight: bold;
          line-height: 1;
          margin-top: 12px;
          margin-bottom: 16px;
        }
        .list-con {
          .list-item {
            background-color: #fff;
            height: 64px;
            border-bottom: 1px solid #f2f2f2;
            display: flex;
            &:first-child {
              border-top-left-radius: 12px;
              border-top-right-radius: 12px;
            }
            &:last-child {
              border-bottom: none;
              border-bottom-left-radius: 12px;
              border-bottom-right-radius: 12px;
            }
            .left,
            .right {
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .right {
              background: #f9f9f9;
              flex: 1;
            }
          }
        }
        .list-deatil {
          height: 64px;
          line-height: 64px;
          font-size: 14px;
          font-weight: bold;
          color: #333333;
        }
      }
    }
  }
}
</style>
