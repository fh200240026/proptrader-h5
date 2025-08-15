<template>
  <Teleport to="body">
    <div class="keywords-panel" @click.stop>
      <div class="header">
        <div v-if="!props.hideHeader" class="header-title">
          <span>{{ props.keyword.typeName }}</span>
          <img
            class="close-img"
            src="@/assets/images/chat/close.png"
            alt=""
            @click="emit('clear')"
          />
        </div>
      </div>
      <div class="body">
        <div
          v-el-loading="{ show: loading, background: 'rgba(0, 0, 0, 0.1)' }"
          class="body-content"
        >
          <el-collapse v-if="data?.length" class="collapse-con">
            <el-collapse-item
              v-for="item in data"
              :key="item.id"
              :name="item.id"
              class="collapse-item"
            >
              <template #title="{ isActive }">
                <div style="padding: 0 10px; line-height: 1.2">
                  {{ item.question }}
                </div>
              </template>
              <div style="padding: 0 10px">
                {{ item.content }}
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { getCsKeywordLogVOList } from '@/server/api/chat'

const props = defineProps({
  keyword: {
    type: Object,
    default: () => null
  }
})

const emit = defineEmits(['clear'])

const data = ref([])
const loading = ref(false)

watch(
  () => props.keyword,
  async newValue => {
    if (!newValue) return
    try {
      loading.value = true
      const { code, data: res } = await getCsKeywordLogVOList({ typeId: newValue.id })
      if (code !== '0000') return

      data.value = res || []
    } finally {
      loading.value = false
    }
  },
  {
    immediate: true
  }
)
</script>

<style lang="scss" scoped>
.keywords-panel {
  position: fixed;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  background-color: #111111;
  z-index: 999;
  overflow: hidden;
  color: #fff;

  @media screen and (min-width: 800px) {
    transform: translateX(-100%);
    max-width: 390px;
    max-height: 590px;
    border-radius: 20px;
  }

  &::before {
    content: '';
    display: block;
    width: 100%;
    height: 540px;
    max-height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-image: url('@/assets/images/chat/bac.png');
    background-repeat: no-repeat;
    background-size: cover;
    pointer-events: none;
  }
  .header {
    .header-title {
      padding-top: 20px;
      text-align: center;
      font-weight: 600;
      font-style: SemiBold;
      font-size: 22px;
      line-height: 100%;
      letter-spacing: 0%;
      text-align: center;
      vertical-align: middle;
      position: relative;
      .close-img {
        width: 20px;
        position: absolute;
        right: 20px;
        top: 20px;
        cursor: pointer;
      }
    }
  }
  .body {
    height: calc(100% - 47px);
    flex: 1;
    padding: 20px;
    .body-content {
      height: 100%;
      overflow: auto;
      :deep(.collapse-con) {
        --el-collapse-border-color: rgba(255, 255, 255, 0.2);
      }
      :deep(.collapse-item) {
        --el-collapse-border-color: rgba(255, 255, 255, 0.2);
        --el-collapse-header-bg-color: rgba(255, 255, 255, 0.1);
        --el-collapse-content-bg-color: rgba(255, 255, 255, 0.1);
        --el-collapse-header-text-color: #fff;
        --el-collapse-content-text-color: #fff;
      }
    }
  }
}
</style>
