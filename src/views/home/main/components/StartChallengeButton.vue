<template>
  <div class="start-challenge-btn" @click="navigate">
    <span class="btn-text">{{ t('BUTTONS.START_CHALLENGE') }}</span>
    <!-- <img
      v-if="type === 'image'"
      src="@/assets/images/home/home-start-challenge-btn-arrow@2x.png"
      alt="arrow"
      class="btn-arrow"
    />
    <van-icon v-else class="btn-arrow-type2" name="arrow" color="#fff" size="12" /> -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { useAuthStore } from '@/stores/auth-dialog'
const { checkIsLogin } = useAuthStore()

const router = useRouter()
const { t } = useI18n()

// 定义props
const props = defineProps({
  // 箭头类型：'image' 使用图片箭头，'icon' 使用图标箭头
  type: {
    type: String,
    default: 'image',
    validator: value => ['image', 'icon'].includes(value)
  },
  // 是否携带查询参数
  query: {
    type: Object,
    default: () => ({})
  },
  // 链接地址，默认为添加挑战页面
  to: {
    type: String,
    default: ROUTES.ADD_CHALLENGE
  },
  // 埋点类型
  burialPointType: {
    type: Number,
    default: BURIAL_POINT_TYPE.CLICK_START_CHALLENGE
  }
})

// 点击按钮导航
const navigate = () => {
  if (!checkIsLogin()) return
  // 记录埋点
  if (props.burialPointType) {
    Promise.resolve(
      saveProBurialPointLogApi({
        pointType: props.burialPointType,
        type: BURIAL_EVENT_TYPE_MAP[props.burialPointType]
      })
    )
  }

  // 导航到目标页面
  router.push({
    name: props.to,
    query: props.query
  })
}
</script>

<style lang="scss" scoped>
.start-challenge-btn {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  // width: 160px;
  // height: 34px;
  min-width: 134px;
  height: 42px;
  padding: 12px 15px;
  border-radius: 10px;
  background: $primary-color;
  color: #fff;
  text-align: center;
  vertical-align: middle;
  cursor: pointer;
  user-select: none;
  transition:
    transform 0.2s,
    opacity 0.2s;
  -webkit-tap-highlight-color: transparent;

  &:active {
    transform: scale(0.98);
    opacity: 0.9;
  }

  .btn-text {
    font-family: $font-family-sf-ui-display;
    margin-right: 3px;
    font-size: 16px;
    font-weight: 500;
  }

  .btn-arrow {
    width: 13px;
    height: 13px;
    object-fit: contain;
  }

  .btn-arrow-type2 {
    margin-top: 1px;
  }
}
</style>
