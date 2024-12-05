<template>
  <div class="challenge-rules">
    <sub-page-layout :title="TEXTS.CHALLENGE_RULES.TITLE">
      <div class="content-container" v-pseudo-class:before="'gradient-bg-header'">
        <div class="header">
          <h2>{{ TEXTS.CHALLENGE_RULES.HEADER.TITLE }}</h2>
          <p>{{ TEXTS.CHALLENGE_RULES.HEADER.DESCRIPTION }}</p>
        </div>

        <div class="step-card">
          <div class="step-header">
            <div class="white-bg">
              <div class="number">{{ TEXTS.CHALLENGE_RULES.STEP_1.NUMBER }}</div>
              <div class="title">{{ TEXTS.CHALLENGE_RULES.STEP_1.TITLE }}</div>
            </div>
          </div>
          <p class="step-desc">{{ TEXTS.CHALLENGE_RULES.STEP_1.DESCRIPTION }}</p>
          <div class="step-rules">
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_1.RULES.PROFIT }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_1.RULES.LOSS }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_1.RULES.TIME }}</span>
            </div>
          </div>
        </div>

        <div class="step-card">
          <div class="step-header">
            <div class="white-bg">
              <div class="number">{{ TEXTS.CHALLENGE_RULES.STEP_2.NUMBER }}</div>
              <div class="title">{{ TEXTS.CHALLENGE_RULES.STEP_2.TITLE }}</div>
            </div>
          </div>
          <p class="step-desc">{{ TEXTS.CHALLENGE_RULES.STEP_2.DESCRIPTION }}</p>
          <div class="step-rules">
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_2.RULES.PROFIT }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_2.RULES.LOSS }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_2.RULES.TIME }}</span>
            </div>
          </div>
        </div>

        <div class="step-card">
          <div class="step-header">
            <div class="white-bg">
              <div class="number">{{ TEXTS.CHALLENGE_RULES.STEP_3.NUMBER }}</div>
              <div class="title">{{ TEXTS.CHALLENGE_RULES.STEP_3.TITLE }}</div>
            </div>
          </div>
          <p class="step-desc">{{ TEXTS.CHALLENGE_RULES.STEP_3.DESCRIPTION }}</p>
          <div class="step-rules">
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_3.RULES.PROFIT }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_3.RULES.LOSS }}</span>
            </div>
            <div class="rule-item">
              <i class="check-icon"></i>
              <span>{{ TEXTS.CHALLENGE_RULES.STEP_3.RULES.REFUND }}</span>
            </div>
          </div>
        </div>
      </div>
    </sub-page-layout>
  </div>
</template>

<script setup name="ChallengeRules">
import SubPageLayout from '@/components/layout/SubPageLayout.vue'
import { TEXTS } from '@/constants/texts'
</script>

<style lang="scss" scoped>
.challenge-rules {
  height: 100%;
  background: linear-gradient(180deg, #000 0%, $bg-dark-1 100%);
}

.header {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 132px;
  margin: 0 -10px 25px;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  overflow: hidden;

  h2 {
    position: relative;
    z-index: 1;
    margin: 0 0 12px;
    font-family: $font-family-bold;
    font-size: 20px;
    line-height: 1.2;
  }

  p {
    position: relative;
    z-index: 1;
    margin: 0;
    font-size: 14px;
    line-height: 1.4;
    opacity: 0.8;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 130px;
    background: url('@/assets/images/bg@2x.png') 100% no-repeat;
    background-size: 100% 100%;
  }
}

.content-container {
  display: flex;
  flex-direction: column;
  margin: 10px 20px 25px;
  padding: 25px 10px;
  border-radius: 30px;
  background: $bg-dark-4;

  .step-card {
    position: relative;

    // background: rgb(255 255 255 / 10%);
    // border-radius: 20px;
    padding: 0;
    background: url('@images/bg_step.png') 100% no-repeat;
    overflow: hidden;
    margin-bottom: 25px;
    background-size: 100% 100%;

    &:last-child {
      margin-bottom: 0;
    }

    .step-header {
      .white-bg {
        // background: $text-white-0;
        padding: 16px 20px;
        border-radius: 20px 20px 0 0;
        text-align: center;

        .number {
          color: $primary-color;
          font-family: $font-family-bold;
          font-size: 16px;
          margin-bottom: 4px;
        }

        .title {
          color: $primary-color;
          font-family: $font-family-bold;
          font-size: 16px;
        }
      }
    }

    .step-desc {
      margin: 0;
      padding: 20px 20px 0;
      color: rgba($text-white-0, 0.8);
      font-size: 14px;
      line-height: 1.5;
    }

    .step-rules {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      padding: 10px 20px 20px;

      .rule-item {
        display: flex;
        align-items: left;
        gap: 5px;
        flex: 0 0 calc(50% - 6px);

        .check-icon {
          width: 20px;
          height: 20px;
          background: url('@/assets/images/edit_reval_select@2x.png') no-repeat center/contain;
        }

        span {
          color: $primary-color;
          font-family: AppleSDGothicNeo-SemiBold;
          font-size: 13px;
        }
      }
    }
  }
}
</style>
