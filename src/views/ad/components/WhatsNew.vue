<template>
  <section class="whats-new-section">
    <header class="section-header">
      <div class="header-content">
        <div class="title-wrapper">
          <h2 class="section-title">What's new</h2>
        </div>
      </div>
    </header>
    <div class="section-content">
      <div class="description">New game, enjoy downloading and playing together.</div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.whats-new-section {
  padding: 24px 0;
  color: rgb(32 33 36);
  font-family: 'Google Sans', Roboto, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizelegibility;
  contain: style;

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
        letter-spacing: 0;
      }
    }
  }

  .section-content {
    .description {
      color: rgb(95 99 104);
      font-family: Roboto, arial, sans-serif;
      font-size: 0.875rem;
      line-height: 1.25rem;
      -webkit-tap-highlight-color: transparent;
    }
  }
}
</style>
