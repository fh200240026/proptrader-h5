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
        content="Want to trade for the best prop firm? Install our app & join the Prop Trader community."
      />
      <div class="description">
        <ul class="feature-list">
          <li>
            <span class="normal-text"
              >Want to trade for the best prop firm? Install our app & join the
            </span>
            <span class="highlight">Prop Trader</span> <span class="normal-text"> community.</span>
          </li>
          <li>
            <span class="highlight">Prop Trader </span>
            <span class="normal-text">is a forex trading evaluation platform with </span>
            <span class="highlight">the lowest participation funds in the world</span>
            <span class="normal-text"
              >, helping traders obtain funding accounts through evaluation challenges.</span
            >
          </li>
          <li>
            <span class="feature-title">easy access:</span>
            <span class="normal-text">Users only need to pay a minimum of the challenge fee </span>
            <span class="highlight">$19.8</span>
            <span class="normal-text">, lower threshold than other trading platforms and </span>
            <span class="highlight">do not need to bear any capital losses</span>.
          </li>
          <li>
            <span class="feature-title">high pass rate:</span>
            <span class="highlight">80% </span>
            <span class="normal-text"
              >of traders passed the second challenge to get funds of up to
            </span>
            <span class="highlight">$200,000</span>.
          </li>
          <li>
            <span class="feature-title">Convenient Payout Options:</span>
            <span class="normal-text"
              >All payouts can be requested through Rise which allows to use up to 4 payment
              options,
            </span>
            <span class="highlight">Easypaisa</span>、<span class="highlight">JazzCash</span>、<span
              class="highlight"
              >USDT</span
            >、<span class="highlight">Local bank transfer</span>
          </li>
          <li>
            <span class="feature-title">High user popularity:</span>
            <span class="normal-text">Join the choice of more than </span>
            <span class="highlight">100,000 traders </span>
            <span class="normal-text">around the world.</span>
          </li>
        </ul>
      </div>

      <div class="updates-section">
        <div class="update-info">
          <p class="other-tip">
            Want to trade for the best prop firm? Install our app & join the community.
          </p>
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
  max-width: 860px;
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
      color: rgb(95 99 104);
      font-family: $font-family-ad-2;
      font-size: 0.875rem;
      line-height: 1.25rem;
      letter-spacing: 0.01em;

      .feature-list {
        margin: 0;
        padding: 0;
        list-style: none;

        li {
          position: relative;
          margin-bottom: 12px;
          padding-left: 16px;

          &::before {
            position: absolute;
            top: 6px;
            left: 0;
            width: 4px;
            height: 4px;
            content: '';
            border: 1px solid #5f6368;
            background-color: #fff;
            border-radius: 50%;
          }
        }
      }

      .highlight {
        color: #f44336;
        font-weight: 600;
      }

      .feature-title {
        display: inline-block;
        color: #202124;
        font-weight: 600;
        text-transform: capitalize;
        margin-right: 4px;
      }

      .normal-text {
        color: #5f6368;
        font-weight: normal;
      }
    }

    .updates-section {
      margin-top: 16px;

      .update-info {
        .other-tip {
          color: #5f6368;
          font-family: $font-family-ad-2;
          font-size: 0.875rem;
          line-height: 1.25rem;
          letter-spacing: 0.01em;
          margin-bottom: 12px;
        }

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
          font-family: $font-family-ad-2;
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
