<template>
  <div class="step-con">
    <div class="left">
      <img class="icon" src="@/assets/images/newGuide/step_4_1.png" alt="" />
      <div class="info-con">
        <div class="info-item">
          <div class="step-card">Wallet balance display</div>
          <div class="line-group">
            <div class="radius"></div>
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
            </div>
          </div>
        </div>
        <div class="info-item item-1">
          <div class="step-card">Click here to switch language</div>
          <div class="line-group">
            <div class="radius"></div>
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
            </div>
          </div>
        </div>
        <div class="info-item item-2">
          <div class="step-card">Click here to view personal authentication information</div>
          <div class="line-group">
            <div class="radius"></div>
            <div class="line-con">
              <div class="line1"></div>
              <div class="line2"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="right">
      <div class="img-con">
        <img class="img1" src="@/assets/images/newGuide/step_4_2.png" alt="" />
      </div>

      <div class="btn-group">
        <div class="btn-item primary" @click="emit('skip')">Finish</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['skip'])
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
    top: 2.5em;
    left: 4.9em;
    .icon {
      width: calc(100vw - 9.8em);
    }
    .info-con {
      .info-item {
        display: flex;
        justify-content: flex-end;
        gap: 0.5em;
        position: relative;
        margin-top: 6.4em;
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
          width: 17em;
          height: 2.61em;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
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
        .line-group {
          width: 36.2em;
          height: 0;
          margin-top: 1.3em;
          display: flex;
          position: relative;
          .line-con {
            display: flex;
            transform: translate(1.1em, 1em);
            .line1 {
              width: 8.4em;
              height: 0.2em;
              background: #86afff;
            }
            .line2 {
              width: 0.2em;
              height: 8.3em;
              background: linear-gradient(-180deg, rgba(134, 175, 255, 0) 0%, #86afff 100%);
              transform: translateY(-8.15em);
            }
          }
          .radius {
            position: absolute;
            left: 0.5em;
            top: 0;
            content: '';
            display: block;
            width: 2.2em;
            min-width: 2.2em;
            height: 2.2em;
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
        &.item-1 {
          margin-top: 8.2em;
          .step-card {
            width: 20.35em;
          }
          .line-group {
            .line-con {
              .line1 {
                width: 15.6em;
              }
              .line2 {
                height: 24.1em;
                transform: translateY(-24.1em);
              }
            }
          }
        }
        &.item-2 {
          margin-top: 8.2em;
          .step-card {
            width: 20.35em;
            height: 3.85em;
          }
          .line-group {
            .line-con {
              .line1 {
                width: 20.1em;
              }
              .line2 {
                height: 42.85em;
                transform: translateY(-42.7em);
              }
            }
          }
        }
      }
    }
  }
  .right {
    position: absolute;
    right: 17.8em;
    bottom: 4.8em;
    gap: 4.8em;
    display: flex;
    justify-content: center;
    align-items: center;
    .img-con {
      padding-top: 6.1em;
      padding-bottom: 8.8em;
      position: relative;
      .img1 {
        width: 95.3em;
      }
    }
    .btn-group {
      margin-top: 3.8em;
      .btn-item {
        width: 14.5em;
        height: 2.65em;
        display: flex;
        justify-content: center;
        align-items: center;
        margin: 0.6em 0;
        opacity: 1;
        border-radius: 0.45em;
        background: linear-gradient(90deg, #64afff 0%, #6f00ff 100%);
        color: #fff;
        font-family: Poppins;
        font-weight: 400;
        font-style: Regular;
        font-size: 2em;
        line-height: 100%;
        letter-spacing: 0%;
        cursor: pointer;
      }
    }
  }
}
</style>
