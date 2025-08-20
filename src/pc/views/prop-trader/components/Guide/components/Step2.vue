<template>
  <div class="step-con">
    <div class="left">
      <img class="icon" src="@/assets/images/newGuide/step_2_1.png" alt="" />
      <div class="info-con">
        <div class="info-item">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
              <div class="line3"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">Your account details</div>
        </div>
        <div class="info-item item-1">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">Your withdrawal information</div>
        </div>
        <div class="info-item item-2">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">Your purchase history</div>
        </div>
        <div class="info-item item-3">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">Coupon information for your account</div>
        </div>
        <div class="info-item item-4">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
              <div class="line3"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">
            Your wallet information on the platform, deposits, withdrawals, and fund transfer status
          </div>
        </div>
        <div class="info-item item-5">
          <div class="line-group">
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
              <div class="line3"></div>
            </div>
            <div class="radius"></div>
          </div>
          <div class="step-card">
            The platform's promotion partner activities, you can get your exclusive promotion link
            here, many users have earned more than $10,000 here
          </div>
        </div>
      </div>
    </div>
    <div class="right">
      <div class="img-con">
        <img class="img1" src="@/assets/images/newGuide/step_2_2.png" alt="" />
        <img class="img2" src="@/assets/images/newGuide/step_2_3.png" alt="" />
      </div>

      <div class="btn-group">
        <div class="btn-item" @click="emit('skip')">Skip</div>
        <div class="btn-item primary" @click="emit('next')">Next (2/4)</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['skip', 'next'])
</script>

<style lang="scss" scoped>
.step-con {
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  font-size: 0.52vw;
  .left {
    position: absolute;
    top: 2.3em;
    left: 6.492em;
    display: flex;
    gap: 1.592em;
    .icon {
      height: calc(100vh - 4.6em);
    }
    .info-con {
      height: calc(100vh - 4.6em);
      padding-top: calc((100vh - 4.6em) * 0.0787);
      .info-item {
        display: flex;
        gap: 1.6em;
        position: relative;
        margin-bottom: calc((100vh - 4.6em) * 0.0348);
        .line-group {
          height: 0px;
          flex: 1;
          width: 10.6em;
          margin-top: calc((100vh - 4.6em) * 0.0225);
          display: flex;
          position: relative;
          .line-con {
            display: flex;
            transform: translate(0.5em, -0.1em);
            .line1 {
              width: 6em;
              height: 0.2em;
              background: linear-gradient(45deg, rgba(134, 175, 255, 0) 0%, #86afff 100%);
              transform: translateY(calc((100vh - 4.6em) * 0.0467));
            }
            .line2 {
              width: 0.2em;
              height: calc((100vh - 4.6em) * 0.0487);
              background: #86afff;
            }
            .line3 {
              width: 3.5em;
              height: 0.2em;
              background: #86afff;
            }
          }
          .radius {
            position: absolute;
            right: 0;
            top: 0;
            content: '';
            display: block;
            width: 2.2em;
            min-width: 2.2em;
            height: 2.2em;
            transform: translateY(-50%);
            background: rgba(#3b76ec, 0.3);
            border-radius: 50%;
            &::after {
              content: '';
              display: block;
              width: 1.2em;
              height: 1.2em;
              background: #8cb2ff;
              border-radius: 50%;
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
            }
          }
        }
        .step-card {
          border-radius: 0.8em;
          opacity: 1;
          background: linear-gradient(
            315.51deg,
            rgba(206, 222, 255, 0.21) 17.95%,
            rgba(76, 136, 255, 0.27) 79.99%
          );
          color: #ffffff;
          backdrop-filter: blur(26.799999237060547px);
          font-family: Poppins;
          font-weight: 600;
          font-style: SemiBold;
          font-size: 1.8em;
          line-height: 1.5;
          letter-spacing: 0%;
          text-transform: capitalize;
          padding: 0.567em;
          width: 22.9em;
          height: calc((100vh - 4.6em) * 0.045);
          text-align: center;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            opacity: 1;
            border-radius: inherit;
            padding: 0.05em; /* 边框宽度 */
            box-sizing: border-box;
            background: linear-gradient(130.96deg, #91b6ff 14.08%, #214386 43.5%, #91b6ff 68.98%);
            -webkit-mask:
              linear-gradient(#fff 0 0) content-box,
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: destination-out;
            mask-composite: exclude;
          }
        }
        &.item-1 {
          margin-bottom: 0.9em;
          .line-group {
            .line-con {
              flex: 1;
              .line1 {
                width: 9.2em;
                transform: translateY(0);
              }
            }
          }
        }
        &.item-2 {
          margin-bottom: calc((100vh - 4.6em) * 0.03);
          .line-group {
            .line-con {
              flex: 1;
              .line1 {
                width: 9.2em;
                transform: translateY(0);
              }
            }
          }
        }
        &.item-3 {
          margin-bottom: calc((100vh - 4.6em) * 0.0222);
          .line-group {
            .line-con {
              flex: 1;
              .line1 {
                width: 9.2em;
                transform: translateY(0);
              }
            }
          }
        }
        &.item-4 {
          margin-bottom: calc((100vh - 4.6em) * 0.096);
          .line-group {
            margin-top: calc((100vh - 4.6em) * 0.06223);
            .line-con {
              flex: 1;
              .line1 {
                transform: translateY(calc((100vh - 4.6em) * -0.06523));
              }
              .line2 {
                height: calc((100vh - 4.6em) * 0.06723);
                transform: translateY(calc((100vh - 4.6em) * -0.06523));
              }
            }
          }
          .step-card {
            height: calc((100vh - 4.6em) * 0.117);
          }
        }
        &.item-5 {
          margin-bottom: 0;
          .line-group {
            margin-top: calc((100vh - 4.6em) * 0.032);
            .line-con {
              flex: 1;
              .line1 {
                width: 2.5em;
                height: 0.2em;
                background: linear-gradient(
                  45deg,
                  rgba(134, 175, 255, 0) 0%,
                  rgba(134, 175, 255, 0.5) 100%
                );
                transform: translateY(calc((100vh - 4.6em) * -0.209));
              }
              .line2 {
                height: calc((100vh - 4.6em) * 0.211);
                transform: translateY(calc((100vh - 4.6em) * -0.209));
                background-color: rgba(134, 175, 255, 0.5);
              }
              .line3 {
                width: 7em;
                height: 0.2em;
                background: linear-gradient(45deg, rgba(134, 175, 255, 0.5) 0%, #86afff 100%);
              }
            }
          }
          .step-card {
            height: calc((100vh - 4.6em) * 0.134);
          }
        }
      }
    }
  }
  .right {
    position: absolute;
    right: 17.6em;
    bottom: 25vh;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    .img-con {
      padding-top: 6.1em;
      padding-bottom: 8.8em;
      position: relative;
      .img1 {
        width: 54em;
      }
      .img2 {
        position: absolute;
        top: 0;
        left: 0;
        width: 22.3em;
      }
    }
    .btn-group {
      .btn-item {
        width: 14.5em;
        height: 2.65em;
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 0.6em 0;
        opacity: 1;
        border-radius: 0.45em;
        border: 0.05em solid #fff;
        color: #fff;
        font-family: Poppins;
        font-weight: 400;
        font-style: Regular;
        font-size: 2em;
        line-height: 100%;
        letter-spacing: 0%;
        cursor: pointer;
        &.primary {
          background: linear-gradient(90deg, #64afff 0%, #6f00ff 100%);
          border-color: transparent;
        }
      }
    }
  }
}
</style>
