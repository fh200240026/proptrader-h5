<template>
  <motion.div
    class="btn-main-wrapper"
    :style="wrapperStyle"
    :variants="buttonVariants"
    initial="initial"
    animate="animate"
    whileHover="hover"
    whileTap="press"
    @click="navigate"
  >
    <div class="btn-main" :class="[`btn-main--${buttonType}`]" :style="mainStyle">
      <template v-if="buttonType === 'primary'">
        <motion.div class="shine-effect" :variants="shineEffectVariants" />
        <div :class="ellipseClass" />
      </template>
      <div class="text-wrapper" :style="textStyle">
        {{ text || t('BUTTONS.START_CHALLENGE') }}
      </div>
    </div>
  </motion.div>
</template>

<script setup>
import { motion } from 'motion-v'
import { useButtonMotion } from '@/composables/useButtonMotion'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants/routes'
import { saveProBurialPointLogApi } from '@/server/api/save-pro-burial-point-log'
import { BURIAL_POINT_TYPE, BURIAL_EVENT_TYPE_MAP } from '@/constants/enums'
import { useAuthStore } from '@/stores/auth-dialog'
import { computed } from 'vue'
const { checkIsLogin } = useAuthStore()

const router = useRouter()
const { t } = useI18n()

// 定义props
const props = defineProps({
  text: {
    type: String,
    default: ''
  },
  buttonType: {
    type: String,
    default: 'primary'
  },
  textColor: {
    type: String,
    default: '#3B76EC'
  },
  wrapperColor: {
    type: String,
    default: ''
  },
  minWidth: {
    type: String,
    default: '2.8rem'
  },
  minHeight: {
    type: String,
    default: '0.56rem'
  },
  ellipseStyle: {
    type: [Number, String],
    default: 1,
    validator: value => [1, 2, '1', '2'].includes(value)
  },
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
  // 链接地址，默认为PC端添加挑战页面
  to: {
    type: String,
    default: ROUTES.PC.ADD_CHALLENGE
  },
  // 埋点类型
  burialPointType: {
    type: Number,
    default: BURIAL_POINT_TYPE.CLICK_START_CHALLENGE
  }
})

const textStyle = computed(() => {
  if (props.buttonType === 'white') {
    return { color: props.textColor }
  }
  return {}
})

const { buttonVariants, shineEffectVariants } = useButtonMotion({
  hasShadow: true
})

const wrapperStyle = computed(() => {
  if (props.wrapperColor) {
    return {
      border: `0.01rem solid ${props.wrapperColor}`,
      padding: '0.025rem'
    }
  }
  return {}
})

const mainStyle = computed(() => ({
  minWidth: props.minWidth,
  minHeight: props.minHeight
}))

const ellipseClass = computed(() => ({
  ellipse: props.ellipseStyle == 1,
  'ellipse-2': props.ellipseStyle == 2
}))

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
.btn-main-wrapper {
  display: flex;
  justify-content: center;
  width: fit-content;
  margin: 0 auto;
  border-radius: 0.14rem;
}

.btn-main {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.1rem 0.4rem;
  border-radius: 0.1rem;
  gap: 0.1rem;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid rgb(255 255 255 / 32%);
  background: #3b76ec;

  &--white {
    background: #fff;
    border-radius: 0.1rem;
    border: none;
  }

  .shine-effect {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgb(255 255 255 / 20%), transparent);
  }

  .ellipse {
    position: absolute;
    bottom: -2.1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 2.15rem;
    height: 2.15rem;
    border-radius: 50%;
    background: #fff;
    filter: blur(0.4rem);
  }

  .ellipse-2 {
    position: absolute;
    bottom: -1.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background: #fff;
    filter: blur(0.2rem);
  }

  .text-wrapper {
    position: relative;
    width: fit-content;
    color: #fff;
    font-size: 0.18rem;
    font-weight: 400;
    text-align: center;
    letter-spacing: 0;
    line-height: normal;
  }
}
</style>
