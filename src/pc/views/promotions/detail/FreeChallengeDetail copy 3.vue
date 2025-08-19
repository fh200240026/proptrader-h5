<template>
  <div class="free-challenge-detail-page">
    <div class="banner-section">
      <div class="banner-content">
        <div class="banner-text">
          <div>Free $1000 Challenge For All</div>
          <div class="reward-amount">
            <div class="reward-label">Reward Amount:</div>
            <div class="reward-value">
              <span class="reward-icon"></span>
              <span class="reward-text">$20/Person</span>
            </div>
          </div>
        </div>
      </div>

      <div class="stats-and-ticker-section">
        <div class="stats-container">
          <div class="stat-item stat-item-1">
            <span class="label">Bonus Amount</span>
            <span class="value">$3088</span>
          </div>
          <div class="stat-item stat-item-2">
            <span class="label">Number of participants</span>
            <span class="value">4514</span>
          </div>
        </div>
        <div class="ticker-container">
          <p>🎉 80002764 successfully registered on 2024-07-17 13:35</p>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content-wrapper">
      <!-- 侧边导航栏 -->
      <PromotionDetailSidebar @item-click="handleNavItemClick" @toggle="handleNavToggle" />

      <div ref="mainContentSection" class="main-content-section">
        <main class="content-area">
          <section class="sponsors-section">
            <div class="section-title">Event Sponsors</div>
            <div class="sponsor-card">
              <div class="sponsor-logo"></div>
              <div class="sponsor-description">
                <p class="sponsor-description-text">
                  Fortex is a leading multi-asset trading technology company, established in 1997,
                  renowned for delivering high-performance, low-latency trading solutions to a
                  global clientele of brokers, banks, hedge funds, and professional traders.
                </p>
                <p class="sponsor-note">For a tutorial on how to use Fortex, please refer to:</p>
                <a href="#" class="youtube-link">
                  <span>YouTube - Fortex Technologies</span>
                  <span class="youtube-icon"></span>
                </a>
              </div>
            </div>
          </section>

          <section class="activity-rules-section">
            <h2 class="section-title">Activity Rules</h2>
            <div class="timeline">
              <div class="timeline-label">The Entire Activity Challenge Period</div>
            </div>
            <div class="steps-container">
              <div class="step step-1">
                <div class="step-label">STEP1</div>
                <div class="step-details">
                  <div class="step-details-text">
                    <span class="step-details-text-1">4days</span>
                    <span class="step-details-text-2">10% Profit</span>
                  </div>
                  <div class="step-badge step-badge-1"></div>
                </div>
              </div>
              <div class="step step-2">
                <div class="step-label">STEP2</div>
                <div class="step-details">
                  <div class="step-details-text">
                    <span class="step-details-text-1">4days</span>
                    <span class="step-details-text-2">5% Profit</span>
                  </div>
                  <div class="step-badge step-badge-2"></div>
                </div>
              </div>
              <div class="step step-funded">
                <div class="step-label">Funded Account</div>
                <div class="step-details">14 Days</div>
              </div>
            </div>
            <div class="final-challenge">
              <div class="challenge-decoration-left"></div>
              <div class="challenge-text-container">
                <div class="challenge-text">Final Challenge Profit Reached $62.5</div>
                <div class="victory-condition">Victory Condition:</div>
              </div>
              <div class="challenge-decoration-right"></div>
            </div>
            <div class="rules-text">
              <p>Each user can claim one free $1000 challenge account, sponsored by Fortex.</p>
              <p>This product is a 2-Step Challenge.</p>
              <p>
                You must complete the challenge and request a payout within 30 days of receiving the
                account.
              </p>
              <p>The maximum payout amount is $20.</p>
              <p>
                The risk management and challenge rules are the same as our real products. All
                participants must comply with KYC and Terms & Conditions (T&C).
              </p>
            </div>
            <div class="challenge-now-caontainer">
              <div class="challenge-now-content">
                <div class="challenge-now-icon banner-icon-challenge"></div>
                <span class="challenge-now-text">Challenge now !</span>
              </div>
              <button class="btn-start-challenge">
                <span class="btn-text">Start Free Challenge Now</span>
                <span class="btn-icon"></span>
              </button>
            </div>
          </section>

          <section class="participation-process-section">
            <h2 class="section-title">Participation Process</h2>
            <div class="process-image-container">
              <img
                src="@/assets/images/promotion/free-challenge/participation-process_icon-1.png"
                alt="Participation Process"
                class="process-image"
              />
              <!-- 步骤文案 -->
              <div class="step-descriptions">
                <div class="step-desc step-desc-1">
                  <div class="step-title">Step 1</div>
                  <div class="step-text">Register</div>
                </div>
                <div class="step-desc step-desc-2">
                  <div class="step-title">Step 2</div>
                  <div class="step-text">
                    <div>Click the banner on</div>
                    <div>the home page</div>
                  </div>
                </div>
                <div class="step-desc step-desc-3">
                  <div class="step-title">Step 3</div>
                  <div class="step-text">
                    <div>Get a free challenge</div>
                    <div>account</div>
                  </div>
                </div>
              </div>
              <!-- 底部提示文案 -->
              <div class="quick-participate-text">
                <strong>Users Who Have Not Participated Can Quickly Participate</strong>
                <br />
                <strong>By Clicking The Button Below !</strong>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import PromotionDetailSidebar from './components/PromotionDetailSidebar.vue'

defineOptions({
  name: 'FreeChallengeDetail'
})

// 侧边栏展开状态
const isSidebarOpen = ref(false)
// 侧边栏高度
const sidebarHeight = ref(0)
// 主内容区域引用
const mainContentSection = ref(null)

// 获取侧边栏高度并设置负margin-top
const updateMainContentMargin = async () => {
  await nextTick()
  const sideNavElement = document.querySelector('.side-nav')
  if (sideNavElement && mainContentSection.value) {
    const height = sideNavElement.offsetHeight
    sidebarHeight.value = height

    // 计算负margin-top，保持原有的1rem顶部间距
    const baseMarginTop = 16 // 1rem = 16px (原始CSS中的margin-top)

    if (isSidebarOpen.value && height > 0) {
      // 侧边栏展开时：负的侧边栏高度 + 基础间距
      const calculatedMargin = baseMarginTop - height
      mainContentSection.value.style.marginTop = `${calculatedMargin}px`
    } else {
      // 侧边栏收起时：保持原有的1rem间距
      mainContentSection.value.style.marginTop = `${baseMarginTop}px`
    }

    console.log(
      'Updated margin-top:',
      mainContentSection.value.style.marginTop,
      'Sidebar height:',
      height
    )
  }
}

// 使用 ResizeObserver 监听侧边栏尺寸变化
const observeSidebarResize = () => {
  const sideNavElement = document.querySelector('.side-nav')
  if (sideNavElement && window.ResizeObserver) {
    const resizeObserver = new ResizeObserver(() => {
      updateMainContentMargin()
    })
    resizeObserver.observe(sideNavElement)

    // 返回清理函数
    return () => resizeObserver.disconnect()
  }
  return null
}

// 处理导航项点击
const handleNavItemClick = (item, index) => {
  // 对于Key Takeaways类型的导航项，可以在这里处理页面内滚动等逻辑
  if (item.type === 'content') {
    console.log('Content navigation clicked:', item.id)
    // TODO: 添加滚动到对应内容区域的逻辑
  }
}

// 处理侧边栏折叠状态
const handleNavToggle = async isOpen => {
  isSidebarOpen.value = isOpen
  // 侧边栏状态变化后重新计算高度
  await updateMainContentMargin()
  console.log('Side nav toggled:', isOpen, 'Height:', sidebarHeight.value)
}

// 清理函数引用
let cleanupResizeObserver = null

// 组件挂载后初始化
onMounted(async () => {
  // 先设置初始的margin-top
  if (mainContentSection.value) {
    mainContentSection.value.style.marginTop = '16px' // 1rem = 16px
  }

  // 延迟执行，确保侧边栏组件完全渲染
  setTimeout(async () => {
    await updateMainContentMargin()

    // 启动尺寸监听
    cleanupResizeObserver = observeSidebarResize()
  }, 100)

  // 监听窗口大小变化
  window.addEventListener('resize', updateMainContentMargin)
})

// 组件卸载时清理事件监听
onUnmounted(() => {
  window.removeEventListener('resize', updateMainContentMargin)

  // 清理 ResizeObserver
  if (cleanupResizeObserver) {
    cleanupResizeObserver()
  }
})
</script>

<style lang="scss" scoped>
.free-challenge-detail-page {
  color: #fff;
  font-family: Poppins;
  min-height: 100vh;

  * {
    font-family: Poppins;
  }
}

.banner-section {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 7rem;
  padding: 0 0.2rem;
  text-align: left;
  background-image: url('@/assets/images/promotion/free-challenge/banner-background.png');
  background-size: cover;
  background-position: center;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  margin: 0 auto 0.5rem;
}

.banner-text {
  width: 7rem;
  background: linear-gradient(91deg, #fff 34.23%, #93b7ff 51.88%, #fff 66.89%);
  font-size: 0.6rem;
  font-weight: 600;
  font-style: normal;
  line-height: 1.2;
  text-transform: capitalize;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.reward-amount {
  display: inline-flex;
  align-items: center;
  width: 4.7rem;
  height: 0.6rem;
  margin-top: 0.3rem;
  padding: 0.12rem 0.24rem;
  background: linear-gradient(90deg, #3b76ec 27.09%, rgb(33 67 134 / 0%) 100%);
  color: #fff;
  gap: 0.08rem;
  -webkit-text-fill-color: currentcolor;
  font-size: 0.26rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 1;
  text-transform: capitalize;

  .reward-label {
  }

  .reward-value {
    display: inline-flex;
    align-items: center;
    gap: 0.08rem;
  }

  .reward-icon {
    display: inline-block;
    content: '';
    width: 0.4rem;
    height: 0.4rem;
    background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-3.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .reward-text {
  }
}

.banner-image img {
  width: 4rem;
}

.stats-and-ticker-section {
  position: absolute;
  bottom: 0;
  left: 50%;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 11.6rem;
  height: 1.34rem;
  transform: translateX(-50%);
  gap: 2rem;
}

.stats-container {
  display: flex;
  gap: 0.3rem;
}

.stat-item {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 2.12rem;
  height: 1rem;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;

  .label {
    margin: 0 0 0 0.3rem;
    color: #fff;
    font-size: 0.13rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
  }

  .value {
    margin: 0 0 0 0.3rem;
    color: #fff;
    font-size: 0.3rem;
    font-weight: 700;
    text-align: center;
    font-style: normal;
    line-height: normal;
  }
}

.stat-item-1 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-1.png');
}

.stat-item-2 {
  background-image: url('@/assets/images/promotion/free-challenge/banner-background_icon-2.png');
}

.ticker-container {
  display: flex;
  align-items: center;
  width: 5.33rem;
  height: 0.5rem;
  padding: 0.12rem 0.2rem;
  background: linear-gradient(180deg, rgb(71 129 244 / 68%) 0%, rgb(71 129 244 / 0%) 100%);
  border-radius: 0.25rem;
  border: 1px solid #fff;
  gap: 0.6rem;
  flex-shrink: 0;

  p {
    margin: 0;
    color: #fff;
    font-family: Roboto;
    font-size: 0.16rem;
    font-weight: 400;
    font-style: normal;
    line-height: normal;
  }
}

.main-content-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;

  .side-nav {
    // position: absolute;
  }
}

.main-content-section {
  position: relative;
  max-width: 11.6rem;
  margin: 0 auto 1.5rem; /* 移除默认margin-top，由JS动态控制 */
  transition: margin-top 0.3s ease; /* 平滑的margin-top过渡动画 */
}

.content-area {
  flex-grow: 1;
}

.section-title {
  margin-bottom: 0.32rem;
  color: #f4f4f4;
  font-size: 0.36rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.sponsor-card {
  display: flex;
  align-items: center;
  gap: 1.18rem;
  background-size: cover;
  background-position: center;
}

.sponsor-logo {
  flex-shrink: 0;
  width: 5.52rem;
  height: 3.3rem;
  background-image: url('@/assets/images/promotion/free-challenge/event-sponsors-card.webp');
  background-size: cover;
  background-position: center;
}

.sponsor-description {
  flex-grow: 1;
}

.sponsor-description-text {
  color: #ececec;
  font-size: 0.18rem;
  font-weight: 400;
  margin-bottom: 0.3rem;
  font-style: normal;
  line-height: normal;
}

.sponsor-note {
  color: #ececec;
  font-size: 0.14rem;
  font-weight: 400;
  margin-top: 0.12rem;
  margin-bottom: 0.16rem;
  font-style: normal;
  line-height: normal;
}

.youtube-link {
  display: inline-flex;
  align-items: center;
  padding: 0.1rem 0.2rem;
  background: $primary-color;
  gap: 0.1rem;
  text-decoration: none;
  border-radius: 8px;
  color: #ececec;
  font-size: 0.18rem;
  font-style: normal;
  font-weight: 400;
  line-height: normal;

  &:hover {
    opacity: 0.8;
  }

  .youtube-icon {
    width: 0.32rem;
    height: 0.32rem;
    background-image: url('@/assets/images/promotion/free-challenge/event-sponsors-card_icon-1.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    flex-shrink: 0;
  }
}

.activity-rules-section {
  margin-top: 1.4rem;
  text-align: center;
}

.timeline {
  position: relative;
  width: 100%;
  max-width: 11.6rem;
  height: 0.23rem;
  margin: 0.5rem auto;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-1.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.timeline-label {
  position: absolute;
  bottom: -0.6rem;
  left: 50%;
  color: #fff;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: center;
  transform: translateX(-50%);
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.steps-container {
  display: flex;
  width: 100%;
  max-width: 11.6rem;
  height: 1.4rem;
  margin-top: 1rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-2.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  font-size: 0.18rem;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  text-transform: capitalize;
}

.step {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 2.9rem;
  height: 1rem;
  padding: 0.04rem 0;
  color: #fff;
}

.step-label {
}

.step-details {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  gap: 0.1rem;

  .step-details-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 0.18rem;
    font-weight: 400;
    line-height: 1.2;
    text-transform: capitalize;

    .step-details-text-1 {
      color: var(---, #97a3ba);
      font-family: Poppins;
      font-size: 16px;
      font-weight: 400;
      text-align: center;
      font-style: normal;
      line-height: 1.2;
      text-transform: capitalize;
    }

    .step-details-text-2 {
      color: #fff;
      font-size: 0.2rem;
      font-style: normal;
      font-weight: 600;
      line-height: 1.2;
      text-transform: capitalize;
    }
  }
}

.step-badge {
  width: 0.44rem;
  height: 0.44rem;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.step-badge-1 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-3.png');
}

.step-badge-2 {
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-4.png');
}

.step-1 {
}

.step-2 {
  margin-top: 0.35rem;
}

.step-funded {
  margin-top: 0.7rem;
  width: 5.8rem;
  height: 0.7rem;

  .step-label {
    margin-left: -2.9rem;
  }
}

.final-challenge {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url('@/assets/images/promotion/free-challenge/final-challenge-bg.png') no-repeat
    center/contain;
  margin-top: 0.44rem;
  gap: 0.24rem;
}

.challenge-decoration-left {
  width: 1.1rem;
  height: 1.03rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-5.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-decoration-right {
  right: -1rem;
  width: 1.1rem;
  height: 1.03rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-6.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-text-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 1.03rem;
}

.challenge-text {
  color: #fff;
  font-size: 0.24rem;
  font-weight: 400;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.victory-condition {
  color: $primary-light-blue;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: center;
  margin-top: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.rules-text {
  width: 100%;
  margin: 0.5rem auto;
  color: #ececec;
  font-size: 0.18rem;
  font-weight: 400;
  text-align: left;
  margin-top: 0.5rem;
  max-width: 11.6rem;
  font-style: normal;
  line-height: normal;
}

.challenge-now-caontainer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 8.67rem;
  height: 1.1rem;
  margin: 0 auto;
  padding: 0.22rem 0.29rem;
  background: rgb(255 255 255 / 10%);
  border-radius: 10px;
  border: 2px solid $primary-color;
}

.challenge-now-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.2rem;
}

.challenge-now-icon {
  width: 0.65rem;
  height: 0.65rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-7.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.challenge-now-text {
  color: #f4f4f4;
  font-size: 0.24rem;
  font-weight: 700;
  text-align: center;
  text-transform: capitalize;
  font-style: normal;
  line-height: normal;
}

.btn-start-challenge {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 2.47rem;
  height: 0.48rem;
  padding: 0 0.2rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 0.08rem;
  border-radius: 1.5rem;
  background: linear-gradient(90deg, #5890ff 0%, #05f 100%);
}

.btn-start-challenge:hover {
  background: #1e40af;
  transform: translateY(-1px);
}

.btn-text {
  color: #fff;
  font-size: 0.14rem;
  font-weight: 600;
  text-transform: capitalize;
  white-space: nowrap;
  flex-shrink: 0;
  font-style: normal;
  line-height: normal;
}

.btn-icon {
  width: 0.18rem;
  height: 0.18rem;
  background-image: url('@/assets/images/promotion/free-challenge/activity-rules_icon-8.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  flex-shrink: 0;
}

.participation-process-section {
  margin-top: 1.4rem;
  text-align: center;
}

.process-image-container {
  position: relative;
  display: inline-block;
  width: 100%;
  margin: 0.32rem auto;
}

.process-image {
  display: block;
  width: 100%;
  max-width: 11.6rem;
  height: auto;
}

.step-descriptions {
  position: absolute;
  top: 1.6rem;
  left: 0;
  display: flex;
  align-items: space-between;
  width: 100%;
  max-width: 11.6rem;
  gap: 2rem;
}

.step-desc {
  display: flex;
  flex-direction: column;
  flex: 1;
  text-align: center;
}

.step-desc-2 {
  flex: 1.5;
  margin-left: -0.2rem;
}

.step-title {
  color: #f4f4f4;
  font-size: 0.24rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.1rem;
  font-style: normal;
  line-height: normal;
  text-transform: capitalize;
}

.step-text {
  color: #f4f4f4;
  font-size: 0.16rem;
  font-weight: 400;
  text-align: center;
  font-style: normal;
  line-height: 120%; /* 19.2px */

  div {
    margin-bottom: 0.02rem;
  }

  div:last-child {
    margin-bottom: 0;
  }
}

.quick-participate-text {
  width: 100%;
  margin: 0.5rem auto;
  color: $primary-color;
  font-size: 0.22rem;
  font-weight: 600;
  text-align: center;
  font-style: normal;
  line-height: 120%; /* 26.4px */
  text-transform: capitalize;

  strong {
    font-weight: 600;
  }
}

@media (width <= 768px) {
  .banner-section {
    height: 5rem;
    padding: 0 0.5rem;
  }

  .banner-content {
    flex-direction: column;
    width: 100%;
    max-width: 8rem;
    gap: 0.3rem;
  }

  .banner-text {
    width: 100%;
    font-size: 0.4rem;
  }

  .reward-amount {
    display: flex;
    justify-content: center;
    width: 3.5rem;
    height: 0.45rem;
    font-size: 0.2rem;
  }

  .stats-and-ticker-section {
    display: flex;
    width: 100%;
    max-width: 8rem;
    height: 0.9rem;
    padding: 0.3rem;
    gap: 0.5rem;
  }

  .stats-container {
    justify-content: center;
  }

  .stat-item {
    width: 1.8rem;
    height: 0.8rem;

    .label {
      font-size: 0.11rem;
    }

    .value {
      font-size: 0.25rem;
    }
  }

  .ticker-container {
    width: 100%;
    max-width: 7rem;
    height: auto;
    padding: 0.1rem 0.15rem;

    p {
      font-size: 0.14rem;
    }
  }

  // .main-content-wrapper {
  //   flex-direction: column;
  //   max-width: 8rem;
  //   margin: 0.5rem auto 1rem;
  //   padding: 0 0.5rem;
  //   gap: 0.5rem;
  // }

  .main-content-section {
    max-width: 8rem;
    margin: 0.5rem auto 1rem;
    padding: 0 0.5rem;
  }

  .section-title {
    font-size: 0.3rem;
    margin-bottom: 0.25rem;
  }

  .sponsor-card {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }

  .sponsor-logo {
    width: 4rem;
    height: 2.4rem;
    margin: 0 auto;
  }

  .sponsor-description-text {
    font-size: 0.16rem;
    margin-bottom: 0.25rem;
  }

  .sponsor-note {
    font-size: 0.12rem;
    margin-bottom: 0.12rem;
  }

  .youtube-link {
    padding: 0.08rem 0.15rem;
    font-size: 0.16rem;

    .youtube-icon {
      width: 0.28rem;
      height: 0.28rem;
    }
  }

  .timeline {
    width: 100%;
    max-width: 8rem;
    height: 0.18rem;
  }

  .timeline-label {
    bottom: -0.5rem;
    font-size: 0.16rem;
  }

  .steps-container {
    width: 100%;
    max-width: 8rem;
    height: 1.2rem;
    font-size: 0.16rem;
  }

  .step {
    width: 2.5rem;
    height: 0.8rem;
  }

  .step-details {
    .step-details-text {
      font-size: 0.16rem;

      .step-details-text-1 {
        font-size: 14px;
      }

      .step-details-text-2 {
        font-size: 0.18rem;
      }
    }
  }

  .step-badge {
    width: 0.38rem;
    height: 0.38rem;
  }

  .step-2 {
    margin-top: 0.33rem;
  }

  .step-funded {
    margin-top: 0.58rem;
    width: 5rem;
    height: 0.6rem;

    .step-label {
      margin-left: -2.5rem;
    }
  }

  .challenge-text {
    font-size: 0.2rem;
  }

  .victory-condition {
    font-size: 0.16rem;
  }

  .rules-text {
    font-size: 0.16rem;
    max-width: 8rem;
  }

  .challenge-now-caontainer {
    width: 100%;
    max-width: 7rem;
    height: 0.9rem;
    padding: 0.18rem 0.25rem;
  }

  .challenge-now-icon {
    width: 0.55rem;
    height: 0.55rem;
  }

  .challenge-now-text {
    font-size: 0.2rem;
  }

  .btn-start-challenge {
    width: 2.2rem;
    height: 0.42rem;
    font-size: 0.12rem;
  }

  .btn-text {
    font-size: 0.12rem;
  }

  .btn-icon {
    width: 0.16rem;
    height: 0.16rem;
  }

  .participation-process-section {
    margin-top: 1.2rem;
  }

  .process-image-container {
    margin: 0.25rem auto;
  }

  .process-image {
    width: 100%;
    max-width: 8rem;
  }

  .step-descriptions {
    top: 0.8rem;
    width: 100%;
    max-width: 8rem;
    gap: 1.2rem;
  }

  .step-desc-2 {
    flex: 1.3;
    margin-left: -0.15rem;
  }

  .step-title {
    font-size: 0.2rem;
    margin-bottom: 0.08rem;
  }

  .step-text {
    font-size: 0.14rem;
  }

  .quick-participate-text {
    margin: 1.2rem auto;
    font-size: 0.18rem;
  }
}
</style>
