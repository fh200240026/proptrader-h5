<template>
  <section class="data-security-section">
    <header class="section-header">
      <div class="header-content">
        <div class="title-wrapper">
          <h2 class="section-title">Data security</h2>
        </div>
        <div class="header-action">
          <button class="more-info-btn" aria-label="See more information about Data Security">
            <div class="btn-ripple"></div>
            <a
              class="btn-link"
              href="javascript:void(0)"
              aria-label="See more information about Data Security"
            ></a>
            <div class="btn-focus-ring"></div>
          </button>
        </div>
      </div>
    </header>

    <div class="section-content">
      <div class="description">
        Your security starts with understanding how developers collect and share your data. Data
        security and privacy practices may vary depending on use, region and age. The following
        information has been provided by the developer, which may be updated over time.
      </div>

      <div class="security-items">
        <!-- Data Not Shared -->
        <div class="security-item">
          <img
            src="@/assets/images/ad/ds_icon_1.gif"
            class="item-icon"
            aria-hidden="true"
            alt="Data not shared icon"
          />
          <div class="item-content">
            <div class="item-title">Data is not shared with third parties</div>
            <div class="item-subtitle">Learn more about how developers announce sharing</div>
          </div>
        </div>

        <!-- No Data Collected -->
        <div class="security-item">
          <img
            src="@/assets/images/ad/ds_icon_2.gif"
            class="item-icon"
            aria-hidden="true"
            alt="No data collected icon"
          />
          <div class="item-content">
            <div class="item-title">No data is collected</div>
            <div class="item-subtitle">Learn more about how developers declare collections</div>
          </div>
        </div>

        <!-- Data Encrypted -->
        <div class="security-item">
          <img
            src="@/assets/images/ad/ds_icon_3.gif"
            class="item-icon"
            aria-hidden="true"
            alt="Data encrypted icon"
          />
          <div class="item-content">
            <div class="item-title">Data is encrypted in transit</div>
          </div>
        </div>

        <!-- Data Deletion -->
        <div class="security-item">
          <img
            src="@/assets/images/ad/ds_icon_4.gif"
            class="item-icon"
            aria-hidden="true"
            alt="Data deletion icon"
          />
          <div class="item-content">
            <div class="item-title">You can request deletion of data</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.data-security-section {
  padding: 24px 0;

  .section-header {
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
      }

      .more-info-btn {
        position: relative;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        width: 48px;
        height: 48px;
        padding: 12px;
        background: none;
        border: none;
        border-radius: 50%;
        cursor: pointer;

        &:hover {
          background-color: rgb(32 33 36 / 4%);
        }

        i {
          color: rgb(32 33 36);
          font-size: 24px;
        }

        .btn-link {
          position: absolute;
          inset: 0;
          cursor: pointer;
        }
      }
    }
  }

  .section-content {
    .description {
      color: rgb(95 99 104);
      font-family: Roboto, arial, sans-serif;
      font-size: 0.875rem;
      line-height: 1.25rem;
      margin-bottom: 16px;
    }

    .security-items {
      display: flex;
      flex-direction: column;
      padding: 20px;
      border: 1px solid rgb(218 220 224);
      border-radius: 8px;
      margin-top: 30px;
      gap: 18px;
    }

    .security-item {
      display: flex;
      align-items: flex-start;

      &:last-child {
        border-bottom: none;
      }

      .item-icon {
        width: 20px;
        height: 20px;
        margin-right: 20px;
        object-fit: contain;
      }

      .item-content {
        flex: 1;

        .item-title {
          color: rgb(95 99 104);
          font-family: Roboto, arial, sans-serif;
          font-size: 0.875rem;
          line-height: 1.25rem;
          font-weight: 400;
        }

        .item-subtitle {
          color: rgb(95 99 104);
          font-family: Roboto, arial, sans-serif;
          font-size: 0.75rem;
          line-height: 1rem;
          margin-top: 4px;
        }
      }
    }
  }
}
</style>
