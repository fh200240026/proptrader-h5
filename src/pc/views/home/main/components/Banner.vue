<template>
  <div class="banner-container">
    <div class="banner-content">
      <div class="banner-text">
        <h1>Where Traders Become <span class="highlight">Professionals</span></h1>
        <el-button class="join-btn" type="primary" @click="handleJoinClick">JOIN US NOW</el-button>
      </div>

      <div class="banner-stats">
        <div class="stat-item">
          <div class="stat-icon">
            <!-- <img src="@/assets/images/home/trustpilot-icon.png" alt="Trustpilot" /> -->
          </div>
          <div class="stat-value">4.7</div>
          <div class="stat-label">Trustpilot</div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <el-icon><Money /></el-icon>
          </div>
          <div class="stat-value">$100+ Millions</div>
          <div class="stat-label">Cumulative Revenue</div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <el-icon><Trophy /></el-icon>
          </div>
          <div class="stat-value">$403,335+</div>
          <div class="stat-label">Top Earner Trader</div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <el-icon><Avatar /></el-icon>
          </div>
          <div class="stat-value">100,000+</div>
          <div class="stat-label">Traders Users</div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <el-icon><Location /></el-icon>
          </div>
          <div class="stat-value">100+</div>
          <div class="stat-label">Countries Worldwide</div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <el-icon><Clock /></el-icon>
          </div>
          <div class="stat-value">24 Hours</div>
          <div class="stat-label">Payout within</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth-dialog'
import { Money, Trophy, Avatar, Location, Clock } from '@element-plus/icons-vue'

defineOptions({
  name: 'BannerPC'
})

const router = useRouter()
const { checkIsLogin } = useAuthStore()

// 处理"加入我们"按钮点击
const handleJoinClick = () => {
  if (checkIsLogin()) {
    router.push('/challenge')
  }
}
</script>

<style lang="scss" scoped>
.banner-container {
  position: relative;
  width: 100%;
  height: 1080px;
  background: linear-gradient(225deg, #002a54 0%, #001f3f 100%);
  overflow: hidden;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    content: '';

    // background-image: url("data:image/svg+xml,%3Csvg width='1920' height='1080' viewBox='0 0 1920 1080' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath opacity='0.3' d='M-40 599C226.5 417.5 459.5 854 762.5 771C1065.5 688 1232.5 427 1549.5 546C1866.5 665 2083 839.5 2083 839.5' stroke='%230098FF' stroke-width='2'/%3E%3Cpath opacity='0.2' d='M-40 628C226.5 446.5 459.5 883 762.5 800C1065.5 717 1232.5 456 1549.5 575C1866.5 694 2083 868.5 2083 868.5' stroke='%230098FF' stroke-width='2'/%3E%3Cpath opacity='0.1' d='M-40 658C226.5 476.5 459.5 913 762.5 830C1065.5 747 1232.5 486 1549.5 605C1866.5 724 2083 898.5 2083 898.5' stroke='%230098FF' stroke-width='2'/%3E%3C/svg%3E");
    background-size: cover;
    background-position: center;
  }
}

.banner-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 100px 40px 20px;
  max-width: 1920px;
}

.banner-text {
  text-align: center;
  margin-top: 200px;

  h1 {
    color: #fff;
    font-size: 76px;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 60px;
    max-width: 900px;

    .highlight {
      color: #00c8ff;
    }
  }

  .join-btn {
    height: 56px;
    padding: 0 35px;
    font-size: 18px;
    font-weight: 600;
    background-color: #ff6934;
    border: none;
    border-radius: 8px;
    transition: all 0.3s ease;

    &:hover {
      background-color: #ff7e4f;
      transform: translateY(-2px);
    }
  }
}

.banner-stats {
  display: flex;
  justify-content: space-around;
  width: 100%;
  max-width: 1200px;
  margin-bottom: 40px;
  padding: 20px 0;

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 15px;
    color: #fff;

    .stat-icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 40px;
      height: 40px;
      margin-bottom: 12px;

      img {
        width: 100%;
        height: auto;
      }

      :deep(.el-icon) {
        color: #00c8ff;
        font-size: 36px;
      }
    }

    .stat-value {
      color: #fff;
      font-size: 24px;
      font-weight: 700;
      margin-bottom: 5px;
    }

    .stat-label {
      font-size: 14px;
      opacity: 0.8;
      text-align: center;
    }
  }
}

// 响应式样式适配
@media (width <= 1600px) {
  .banner-container {
    height: 900px;
  }

  .banner-text {
    margin-top: 150px;

    h1 {
      font-size: 64px;
    }
  }
}

@media (width <= 1200px) {
  .banner-container {
    height: 800px;
  }

  .banner-text {
    margin-top: 100px;

    h1 {
      font-size: 52px;
    }
  }

  .banner-stats {
    flex-wrap: wrap;

    .stat-item {
      width: 33.33%;
      margin-bottom: 25px;
    }
  }
}
</style>
