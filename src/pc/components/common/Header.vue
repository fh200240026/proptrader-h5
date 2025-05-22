<template>
  <el-header class="header">
    <div class="header-inner">
      <!-- LOGO -->
      <div class="logo-container">
        <!-- 建议用SVG或高清PNG，下面是SVG占位，可替换为您的LOGO -->
        <img src="@/assets/images/logo/logo_white_new.png" alt="Logo" class="logo" />
      </div>
      <!-- 主导航 -->
      <div class="nav-menu">
        <a href="/" class="nav-item">Home</a>
        <a href="/faq" class="nav-item">FAQ</a>
        <a href="/trading" class="nav-item">Trading</a>
        <a href="/about" class="nav-item">About us</a>
        <a href="/affiliate" class="nav-item">Affiliate</a>
      </div>
      <!-- 右侧按钮 -->
      <div class="header-actions">
        <el-button class="signup-btn" plain>Sign up</el-button>
        <el-button class="login-btn" type="primary">Log in</el-button>
      </div>
    </div>
  </el-header>
</template>

<script setup>
defineOptions({ name: 'Header' })
</script>

<style lang="scss" scoped>
.header {
  position: absolute;
  top: 0;
  z-index: 50;
  width: 100%;
  height: 60px;
  padding: 0;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgb(255 255 255 / 5%);
    filter: blur(10px);
  }

  .header-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 100%;
    margin: 0 auto;
    padding: 0 20px;
    max-width: 1280px;
  }

  .logo-container {
    display: flex;
    align-items: center;

    .logo {
      width: auto;
      height: 28px;
      object-fit: contain;
    }
  }

  .nav-menu {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;

    .nav-item {
      position: relative;
      height: 60px;
      padding: 0 15px;
      color: #fff;
      font-size: 14px;
      font-weight: 400;
      line-height: 60px;
      text-decoration: none;
      transition: all 0.2s;

      &:hover,
      &.active {
        color: #fff;

        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: #fff;
        }
      }
    }
  }

  .header-actions {
    display: flex;
    gap: 10px;

    .signup-btn {
      height: 34px;
      padding: 0 16px;
      background: transparent;
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border: 1px solid rgb(255 255 255 / 80%);
      border-radius: 4px;

      &:hover {
        background: rgb(255 255 255 / 10%);
      }
    }

    .login-btn {
      height: 34px;
      padding: 0 16px;
      background: #ff6934;
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      border: none;
      border-radius: 4px;

      &:hover {
        background: #ff7e4f;
      }
    }
  }
}
</style>
