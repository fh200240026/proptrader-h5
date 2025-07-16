# 简化版动态REM系统

## 🎯 设计思路

- **1920px及以下**：使用CSS媒体查询（静态断点）
- **1920px以上**：使用JavaScript动态计算（等比缩放）

## 📐 基准设置

- **设计稿宽度**: 1920px
- **基准字体大小**: 100px
- **计算公式**: `fontSize = (屏幕宽度 / 1920) × 100`

## 📊 字体大小对应表

| 屏幕宽度 | 字体大小 | 缩放比例 | 处理方式    |
| -------- | -------- | -------- | ----------- |
| 3840px   | 200px    | 2.0x     | JS动态计算  |
| 2560px   | 133px    | 1.33x    | JS动态计算  |
| 2400px   | 125px    | 1.25x    | JS动态计算  |
| 1920px   | 100px    | 1.0x     | CSS媒体查询 |
| 1280px   | 95px     | 0.95x    | CSS媒体查询 |
| 1024px   | 88px     | 0.88x    | CSS媒体查询 |
| 640px    | 88px     | 0.88x    | CSS媒体查询 |
| 480px    | 80px     | 0.8x     | CSS媒体查询 |
| 376px    | 76px     | 0.76x    | CSS媒体查询 |

## 🚀 使用方法

### 1. 系统已自动启用

在 `App.vue` 中已经初始化，无需额外配置。

### 2. 在CSS中使用

```scss
.my-element {
  width: 3rem; // 300px (设计稿中的300px ÷ 100px = 3rem)
  height: 2rem; // 200px
  font-size: 0.6rem; // 60px
}
```

### 3. 设计稿转换

设计稿中的像素值 ÷ 100 = rem值

| 设计稿尺寸 | CSS写法 | 实际效果        |
| ---------- | ------- | --------------- |
| 300px      | 3rem    | 300px@1920屏幕  |
| 60px       | 0.6rem  | 60px@1920屏幕   |
| 1920px     | 19.2rem | 1920px@1920屏幕 |
| 1080px     | 10.8rem | 1080px@1920屏幕 |

## 📱 响应式效果

### 大屏幕（>1920px）

- **2560px屏幕**: 所有元素放大33%
- **3840px屏幕**: 所有元素放大100%
- **自动等比缩放**，保持设计稿比例

### 中小屏幕（≤1920px）

- **1280px屏幕**: 所有元素缩小5%
- **1024px屏幕**: 所有元素缩小12%
- **640px屏幕**: 所有元素缩小12%
- **使用固定断点**，确保在小屏幕上的可读性

## 🔧 核心实现

### JavaScript部分（useDynamicRem.js）

```javascript
const updateFontSize = () => {
  const screenWidth = window.innerWidth

  if (screenWidth > 1920) {
    // 大于1920px，动态计算
    const fontSize = (screenWidth / 1920) * 100
    document.documentElement.style.fontSize = `${fontSize}px`
  } else {
    // 小于等于1920px，移除JS设置，让CSS接管
    document.documentElement.style.fontSize = ''
  }
}
```

### CSS部分（reset.scss）

```scss
html {
  font-size: 100px; /* 基准：1920px时为100px */
}

@media (width < 1280px) {
  html {
    font-size: 95px;
  }
}

@media (width < 1024px) {
  html {
    font-size: 88px;
  }
}

/* 其他断点... */
```

## 💡 优势

1. **简单高效**: 只需要一个小函数
2. **兼容性好**: 大屏幕动态缩放，小屏幕使用可靠的CSS媒体查询
3. **性能优秀**: 只在>1920px时执行JavaScript
4. **易于维护**: 逻辑清晰，代码量少

## 🎨 实际应用示例

### 首页轮播图

```scss
.hero-banner {
  width: 19.2rem; // 1920px
  height: 10.8rem; // 1080px

  .title {
    font-size: 0.6rem; // 60px
    margin-bottom: 0.2rem; // 20px
  }
}
```

### 不同屏幕下的实际效果

- **1920px屏幕**: 1920×1080px，标题60px
- **2560px屏幕**: 2560×1440px，标题80px
- **1280px屏幕**: 1824×1026px，标题57px

## 📋 注意事项

1. **只影响大屏幕**: 小于1920px的屏幕使用静态断点
2. **自动清理**: 当屏幕缩小到1920px以下时，自动移除JS设置
3. **防抖优化**: 窗口大小改变时有100ms防抖延迟

这个方案完美符合你的需求：保持现有的CSS断点设置，只对大屏幕进行动态缩放！
