<template>
  <div class="app-support">
    <!-- Application Support Section -->
    <section class="support-section">
      <header>
        <div class="header-content" id="developer-contacts-heading">
          <div class="title-wrapper">
            <h2 class="section-title">Application Support</h2>
          </div>
        </div>
      </header>
    </section>

    <!-- Flag as inappropriate Section -->
    <div class="flag-section">
      <section class="flag-content">
        <div class="flag-wrapper">
          <a href="javascript:void(0)" class="flag-link">
            <span>Flag as inappropriate</span>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.app-support {
  padding: 24px 0;
  color: rgb(32 33 36);
  font-family: 'Google Sans', Roboto, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizelegibility;
  -webkit-tap-highlight-color: transparent;

  .support-section {
    header {
      .header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;

        .title-wrapper {
          flex: 1;
        }

        .section-title {
          margin: 0;
          color: rgb(32 33 36);
          font-family: 'Google Sans', 'Noto Sans Myanmar UI', arial, sans-serif;
          font-size: 1.125rem;
          font-weight: 500;
          line-height: 1.5rem;
          letter-spacing: 0;
        }

        .more-info-btn {
          position: relative;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          width: 48px;
          height: 48px;
          padding: 12px;
          border: none;
          border-radius: 50%;
          background: none;
          cursor: pointer;

          &:hover {
            background-color: rgb(32 33 36 / 4%);
          }

          i {
            color: rgb(95 99 104);
            font-size: 24px;
          }
        }
      }
    }
  }

  .flag-section {
    margin-top: 16px;

    .flag-content {
      .flag-wrapper {
        .flag-link {
          display: flex;
          align-items: center;
          padding: 8px 0;
          color: rgb(32 33 36);
          font-size: 0.875rem;
          font-weight: bold;
          gap: 8px;
          text-decoration: none;

          &:hover {
            text-decoration: underline;
          }

          i {
            font-size: 20px;
          }
        }
      }
    }
  }
}
</style>
