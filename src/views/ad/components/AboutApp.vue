<template>
  <section class="about-section">
    <header class="about-header">
      <div class="header-content">
        <div class="title-wrapper">
          <h2 class="section-title">About this app</h2>
        </div>
        <div class="header-action">
          <button class="more-info-btn" aria-label="See more information about About this game">
            <div class="btn-ripple"></div>
            <div class="btn-focus-ring"></div>
          </button>
        </div>
      </div>
    </header>

    <div class="about-content">
      <meta
        itemprop="description"
        content="Want to trade for the best prop firm? Install our app & join the Vebson Prop community."
      />
      <div class="description">
        <p>
          Want to trade for the best prop firm? Install our app & join the Vebson Prop community.
        </p>
        <p>
          Vebson Prop is a forex trading evaluation platform with the lowest participation funds in
          the world, helping traders obtain funding accounts through evaluation challenges.
        </p>
        <p>✨ Key Features ✨</p>
        <p>
          💰 Easy Access: Users only need to pay a minimum of the challenge fee $19.8, lower
          threshold than other trading platforms and do not need to bear any capital losses.
        </p>
        <p>
          📈 High Pass Rate: 80% of traders passed the second challenge to get funds of up to
          $200,000.
        </p>
        <p>
          💳 Convenient Payout Options: All payouts can be requested through Rise which allows to
          use up to 4 payment options, Easypaisa、JazzCash、USDT、Local bank transfer
        </p>
        <p>
          👥 High User Popularity: Join the choice of more than 100,000 traders around the world.
        </p>
      </div>

      <div class="updates-section">
        <div class="update-info">
          <div class="update-title">Updates</div>
          <div class="update-date">29 Dec 2023</div>
        </div>
      </div>

      <div class="tag-buttons-wrapper">
        <div class="tag-buttons">
          <button class="tag-button">
            <span class="btn-text">Finance</span>
          </button>
          <button class="tag-button">
            <span class="btn-text">Investment resource</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about-section {
  container-type: inline-size;
  container-name: section-wrapper;
  width: 100%;
  color: rgb(32 33 36);

  .about-header {
    padding: 0 0 12px;

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .title-wrapper {
        flex: 1;
        min-width: 0;
      }

      .section-title {
        margin: 0;
        padding: 0;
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
        height: 48px;
        padding: 0;
        background: none;
        box-sizing: border-box;
        min-width: 48px;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        outline: none;

        &:hover {
          background-color: rgb(32 33 36 / 4%);
        }

        i {
          color: rgb(32 33 36);
          font-size: 24px;
        }
      }
    }
  }

  .about-content {
    .description {
      font-family: Roboto, arial, sans-serif;
      font-size: 0.875rem;
      line-height: 1.25rem;

      p {
        margin: 0 0 12px;
        white-space: pre-wrap;
        color: rgb(95 99 104);
      }
    }

    .updates-section {
      margin-top: 16px;

      .update-info {
        .update-title {
          font-family: 'Google Sans', 'Noto Sans Myanmar UI', arial, sans-serif;
          font-size: 1rem;
          line-height: 1.5rem;
          font-weight: 500;
          letter-spacing: 0;
          margin-bottom: 4px;
        }

        .update-date {
          color: rgb(95 99 104);
          font-family: Roboto, arial, sans-serif;
          font-size: 0.875rem;
          line-height: 1.25rem;
        }
      }
    }

    .tag-buttons-wrapper {
      margin-top: 16px;

      .tag-buttons {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }

      .tag-button {
        position: relative;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        height: 32px;
        padding: 0 16px;
        background: transparent;
        color: rgb(95 99 104);
        font-family: 'Google Sans', 'Noto Sans Myanmar UI', arial, sans-serif;
        font-size: 0.875rem;
        font-weight: 500;
        border: 1px solid rgb(218 220 224);
        border-radius: 8px;
        cursor: pointer;
        white-space: nowrap;

        &:hover {
          background-color: rgb(32 33 36 / 4%);
        }

        .btn-text {
          position: relative;
          z-index: 1;
        }
      }
    }
  }
}
</style>
