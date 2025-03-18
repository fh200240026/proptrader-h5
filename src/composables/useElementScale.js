/**
 * useElementScale - 元素缩放Composable
 * 一个用于控制元素缩放和位置的自定义Hook
 */

import { ref, onMounted, onUnmounted, watch } from 'vue'
import gsap from 'gsap'

/**
 * @typedef {Object} ScrollVisibilityOptions
 * @property {boolean} [enabled=false] - 是否启用滚动时显示/隐藏功能
 * @property {string} [containerSelector='.scroll-wrapper'] - 滚动容器选择器
 * @property {number} [threshold=30] - 滚动触发阈值（像素）
 * @property {number} [hideDelay=150] - 滚动停止后显示延迟（毫秒）
 */

/**
 * @typedef {Object} ScaleOptions
 * @property {number} [toScale=0.2] - 目标缩放比例
 * @property {number} [fromScale=1] - 初始缩放比例
 * @property {Object} [defaultPosition={x:0,y:300}] - 默认缩放位置
 * @property {number} [duration=0.5] - 动画持续时间（秒）
 * @property {string} [transformOrigin='0% 50%'] - 变换原点
 * @property {Function} [onScaleStart] - 缩放开始回调
 * @property {Function} [onScaleEnd] - 缩放结束回调
 * @property {ScrollVisibilityOptions} [scrollVisibilityOptions] - 滚动显示/隐藏相关配置
 */

/**
 * 元素缩放Composable
 * @param {Object} options - 缩放配置选项
 * @param {ScaleOptions} [options.initialOptions] - 初始缩放选项
 * @returns {Object} 包含缩放方法和状态的对象
 */
export default function useElementScale(options = {}) {
  // 默认配置
  const defaultOptions = {
    toScale: 0.2, // 目标缩放比例
    fromScale: 1, // 初始缩放比例
    defaultPosition: { x: 0, y: 300 }, // 默认缩放位置
    duration: 0.5, // 动画持续时间（秒）
    transformOrigin: '0% 0%', // 变换原点
    onScaleStart: null, // 缩放开始回调
    onScaleEnd: null, // 缩放结束回调
    scrollVisibilityOptions: {
      enabled: false,
      containerSelector: '.scroll-wrapper',
      threshold: 30,
      hideDelay: 150
    }
  }

  // 合并选项
  const scaleOptions = { ...defaultOptions, ...options.initialOptions }

  // 状态
  const isScaling = ref(false) // 是否正在缩放
  const isMinimized = ref(false) // 是否处于缩小状态
  const lastPosition = ref({ x: 0, y: 0 }) // 上次缩放位置
  const currentTimeline = ref(null) // 当前GSAP时间线

  // 新增滚动相关状态
  const isScrolling = ref(false)
  const scrollTimeout = ref(null)
  const isVisible = ref(true)
  const lastScrollTop = ref(0)
  const lastTouchY = ref(0)
  const touchStartY = ref(0)
  const scrollContainer = ref(null)

  /**
   * 处理滚动隐藏逻辑
   */
  const handleScrollHide = scrollDiff => {
    // 如果未启用滚动隐藏功能，直接返回
    if (!scaleOptions.scrollVisibilityOptions.enabled) return

    if (scrollDiff > scaleOptions.scrollVisibilityOptions.threshold && isVisible.value) {
      isScrolling.value = true
      isVisible.value = false
      console.log('[useElementScale] 触发隐藏:', { scrollDiff, isVisible: isVisible.value })
    }

    // 清除之前的定时器
    if (scrollTimeout.value) {
      clearTimeout(scrollTimeout.value)
    }

    // 设置新的定时器
    scrollTimeout.value = setTimeout(() => {
      isScrolling.value = false
      isVisible.value = true
      console.log('[useElementScale] 延时显示:', { isVisible: isVisible.value })
    }, scaleOptions.scrollVisibilityOptions.hideDelay)
  }

  /**
   * 处理触摸开始事件
   */
  const handleTouchStart = event => {
    // 如果未启用滚动隐藏功能或未处于缩小状态，直接返回
    if (!scaleOptions.scrollVisibilityOptions.enabled || !isMinimized.value) return

    touchStartY.value = event.touches[0].clientY
    lastTouchY.value = touchStartY.value
  }

  /**
   * 处理触摸移动事件
   */
  const handleTouchMove = event => {
    // 如果未启用滚动隐藏功能或未处于缩小状态，直接返回
    if (!scaleOptions.scrollVisibilityOptions.enabled || !isMinimized.value) return

    const currentTouchY = event.touches[0].clientY
    const touchDiff = Math.abs(currentTouchY - lastTouchY.value)

    console.log('[useElementScale] 触摸移动:', {
      currentTouchY,
      lastTouchY: lastTouchY.value,
      touchDiff,
      threshold: scaleOptions.scrollVisibilityOptions.threshold
    })

    if (touchDiff > scaleOptions.scrollVisibilityOptions.threshold) {
      handleScrollHide(touchDiff)
    }

    lastTouchY.value = currentTouchY
  }

  /**
   * 处理容器滚动事件
   */
  const handleScroll = event => {
    // 如果未启用滚动隐藏功能或未处于缩小状态，直接返回
    if (!scaleOptions.scrollVisibilityOptions.enabled || !isMinimized.value) {
      console.log('[useElementScale] 滚动处理被跳过:', {
        enabled: scaleOptions.scrollVisibilityOptions.enabled,
        isMinimized: isMinimized.value
      })
      return
    }

    const container = event.target
    const currentScrollTop = container.scrollTop
    const scrollDiff = Math.abs(currentScrollTop - lastScrollTop.value)

    console.log('[useElementScale] 滚动检测:', {
      currentScrollTop,
      lastScrollTop: lastScrollTop.value,
      scrollDiff,
      threshold: scaleOptions.scrollVisibilityOptions.threshold
    })

    handleScrollHide(scrollDiff)
    lastScrollTop.value = currentScrollTop
  }

  // 初始化滚动监听
  const initScrollListener = () => {
    // 如果未启用滚动隐藏功能，不初始化监听器
    if (!scaleOptions.scrollVisibilityOptions.enabled) {
      console.log('[useElementScale] 滚动隐藏功能未启用，跳过初始化监听器')
      return
    }

    // 查找滚动容器
    const container = document.querySelector(scaleOptions.scrollVisibilityOptions.containerSelector)
    if (container) {
      console.log('[useElementScale] 找到滚动容器，添加事件监听')
      scrollContainer.value = container

      // 添加滚动事件监听
      container.addEventListener('scroll', handleScroll, { passive: true })

      // 添加触摸事件监听
      container.addEventListener('touchstart', handleTouchStart, { passive: true })
      container.addEventListener('touchmove', handleTouchMove, { passive: true })
    } else {
      console.warn(
        '[useElementScale] 未找到滚动容器:',
        scaleOptions.scrollVisibilityOptions.containerSelector
      )
    }
  }

  // 在组件挂载时添加事件监听
  onMounted(() => {
    console.log('[useElementScale] 组件挂载，初始化事件监听')
    initScrollListener()
  })

  // 在组件卸载时移除事件监听和清理定时器
  onUnmounted(() => {
    console.log('[useElementScale] 组件卸载，清理监听器')
    if (scrollContainer.value) {
      scrollContainer.value.removeEventListener('scroll', handleScroll)
      scrollContainer.value.removeEventListener('touchstart', handleTouchStart)
      scrollContainer.value.removeEventListener('touchmove', handleTouchMove)
    }
    if (scrollTimeout.value) {
      clearTimeout(scrollTimeout.value)
    }
    if (currentTimeline.value) {
      currentTimeline.value.kill()
    }
  })

  // 监听 isMinimized 的变化
  watch(isMinimized, newVal => {
    console.log('[useElementScale] isMinimized 变化:', newVal)
    if (!newVal) {
      // 如果不是缩小状态，确保元素可见
      isVisible.value = true
    }
  })

  /**
   * 从元素的transform样式中提取位置和缩放信息
   * @param {HTMLElement} element - DOM元素
   * @returns {{x: number, y: number, scale: number}} 提取的位置和缩放信息
   */
  const extractTransformValues = element => {
    // 默认值
    const result = {
      x: 0,
      y: 0,
      scale: scaleOptions.fromScale
    }

    try {
      // 获取计算后的样式
      const computedStyle = window.getComputedStyle(element)
      const transform = computedStyle.transform || computedStyle.webkitTransform

      // 如果没有transform或者是'none'，返回默认值
      if (!transform || transform === 'none') {
        console.log('[useElementScale] 元素没有transform样式，使用默认值')
        return result
      }

      // 提取位置信息
      const matrixMatch = transform.match(/matrix(?:3d)?\(([^)]+)\)/)
      if (matrixMatch) {
        const matrixValues = matrixMatch[1].split(', ').map(parseFloat)

        // 检查是否是3D矩阵
        if (matrixValues.length > 6) {
          // matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1)
          result.x = matrixValues[12]
          result.y = matrixValues[13]
          // 从矩阵中提取缩放比例是复杂的，这里简化处理
          const scaleX = Math.sqrt(
            matrixValues[0] * matrixValues[0] + matrixValues[1] * matrixValues[1]
          )
          result.scale = scaleX
        } else {
          // matrix(a, b, c, d, tx, ty)
          result.x = matrixValues[4]
          result.y = matrixValues[5]
          // 从矩阵中提取缩放比例
          const scaleX = Math.sqrt(
            matrixValues[0] * matrixValues[0] + matrixValues[1] * matrixValues[1]
          )
          result.scale = scaleX
        }
      } else {
        // 尝试直接从transform字符串提取信息
        const translateMatch = transform.match(/translate\(([^,]+),\s*([^)]+)\)/)
        if (translateMatch && translateMatch.length >= 3) {
          result.x = parseFloat(translateMatch[1])
          result.y = parseFloat(translateMatch[2])
        }

        const scaleMatch = transform.match(/scale\(([^)]+)\)/)
        if (scaleMatch && scaleMatch.length >= 2) {
          result.scale = parseFloat(scaleMatch[1])
        }
      }

      console.log('[useElementScale] 提取的transform值:', result)
      return result
    } catch (error) {
      console.error('[useElementScale] 提取transform值失败:', error)
      return result
    }
  }

  /**
   * 缩小指定元素
   * @param {HTMLElement} element - 要缩放的DOM元素
   * @param {Object} [customOptions] - 自定义选项（覆盖默认选项）
   * @returns {boolean} 操作是否成功
   */
  const scaleOut = (element, customOptions = {}) => {
    try {
      if (!element || isScaling.value) {
        console.log(
          '[useElementScale] 缩放被跳过:',
          !element ? '元素不存在' : '正在进行其他缩放操作'
        )
        return false
      }

      // 合并自定义选项
      const options = { ...scaleOptions, ...customOptions }

      console.log('[useElementScale] 开始缩放元素')

      // 设置状态
      isScaling.value = true

      // 调用开始回调
      if (typeof options.onScaleStart === 'function') {
        options.onScaleStart('out')
      }

      // 终止现有动画
      if (currentTimeline.value) {
        currentTimeline.value.kill()
      }

      // 提取当前位置和缩放信息
      const { x: currentX, y: currentY, scale: currentScale } = extractTransformValues(element)

      // 获取元素原始尺寸
      const rect = element.getBoundingClientRect()
      const elementWidth = rect.width / currentScale
      const elementHeight = rect.height / currentScale

      // 计算缩放后的尺寸
      const scaledHeight = elementHeight * options.toScale

      // 确定目标位置
      let targetX, targetY

      // 优先使用上次位置
      if (lastPosition.value.x !== 0 || lastPosition.value.y !== 0) {
        console.log('[useElementScale] 使用上次位置缩放:', lastPosition.value)
        targetX = lastPosition.value.x
        targetY = lastPosition.value.y
      } else {
        // 首次缩放使用默认位置
        targetX = options.defaultPosition.x
        targetY = options.defaultPosition.y
        console.log('[useElementScale] 使用默认位置缩放:', { x: targetX, y: targetY })
      }

      // 创建GSAP时间线
      const tl = gsap.timeline()
      currentTimeline.value = tl

      // 设置初始状态
      tl.set(element, {
        x: currentX,
        y: currentY,
        scale: currentScale,
        transformOrigin: options.transformOrigin,
        force3D: true,
        overwrite: true
      })

      // 添加短暂延迟确保初始状态被应用
      tl.to(element, {
        duration: 0.01,
        x: currentX,
        y: currentY,
        scale: currentScale,
        onStart: () => {
          console.log('[useElementScale] 设置初始缩放位置:', {
            x: currentX,
            y: currentY,
            scale: currentScale
          })
        }
      })

      // 执行缩放动画
      tl.to(element, {
        duration: options.duration,
        x: targetX,
        y: targetY,
        scale: options.toScale,
        ease: 'power2.out',
        force3D: true,
        onComplete: () => {
          // 更新状态
          isMinimized.value = true
          isScaling.value = false
          console.log('[useElementScale] 缩小完成:', {
            x: targetX,
            y: targetY,
            scale: options.toScale
          })

          // 调用结束回调
          if (typeof options.onScaleEnd === 'function') {
            options.onScaleEnd('out', { x: targetX, y: targetY, scale: options.toScale })
          }
        }
      })

      return true
    } catch (error) {
      console.error('[useElementScale] 缩放失败:', error)
      isScaling.value = false
      return false
    }
  }

  /**
   * 放大指定元素
   * @param {HTMLElement} element - 要缩放的DOM元素
   * @param {Object} [customOptions] - 自定义选项（覆盖默认选项）
   * @returns {boolean} 操作是否成功
   */
  const scaleIn = (element, customOptions = {}) => {
    try {
      if (!element || !isMinimized.value || isScaling.value) {
        console.log(
          '[useElementScale] 放大被跳过:',
          !element ? '元素不存在' : !isMinimized.value ? '元素未被缩小' : '正在进行其他缩放操作'
        )
        return false
      }

      // 合并自定义选项
      const options = { ...scaleOptions, ...customOptions }

      console.log('[useElementScale] 开始放大元素')

      // 设置状态
      isScaling.value = true

      // 调用开始回调
      if (typeof options.onScaleStart === 'function') {
        options.onScaleStart('in')
      }

      // 终止现有动画
      if (currentTimeline.value) {
        currentTimeline.value.kill()
      }

      // 提取当前位置和缩放信息
      const { x: currentX, y: currentY, scale: currentScale } = extractTransformValues(element)

      console.log('[useElementScale] 当前元素状态:', {
        x: currentX,
        y: currentY,
        scale: currentScale,
        transform: element.style.transform,
        computedTransform: window.getComputedStyle(element).transform
      })

      // 确保有位置信息 - 使用多种备用策略
      let finalX = currentX
      let finalY = currentY
      let finalScale = currentScale

      // 如果位置信息为0，尝试从lastPosition获取
      if (
        finalX === 0 &&
        finalY === 0 &&
        (lastPosition.value.x !== 0 || lastPosition.value.y !== 0)
      ) {
        finalX = lastPosition.value.x
        finalY = lastPosition.value.y
        console.log('[useElementScale] 使用lastPosition作为备用:', { x: finalX, y: finalY })
      }

      // 如果缩放值为1或未定义，使用options的toScale
      if (finalScale === options.fromScale) {
        finalScale = options.toScale
        console.log('[useElementScale] 使用配置的toScale作为备用:', finalScale)
      }

      // 保存当前位置，以便下次缩放使用
      lastPosition.value = { x: finalX, y: finalY }
      console.log('[useElementScale] 保存位置用于下次缩放:', lastPosition.value)

      // 创建GSAP时间线
      const tl = gsap.timeline()
      currentTimeline.value = tl

      // 设置初始状态 - 强制使用当前位置
      tl.set(element, {
        x: finalX,
        y: finalY,
        scale: finalScale,
        transformOrigin: options.transformOrigin,
        force3D: true,
        overwrite: 'all' // 确保覆盖所有现有transform
      })

      // 添加短暂延迟确保初始状态被应用
      tl.to(element, {
        duration: 0.01,
        x: finalX,
        y: finalY,
        scale: finalScale,
        onStart: () => {
          console.log('[useElementScale] 设置初始放大位置:', {
            x: finalX,
            y: finalY,
            scale: finalScale
          })
        }
      })

      // 执行放大动画 - 总是到0,0位置和原始大小
      tl.to(element, {
        duration: options.duration,
        x: 0,
        y: 0,
        scale: options.fromScale,
        ease: 'power2.out',
        force3D: true,
        onComplete: () => {
          // 恢复z-index以确保恢复后的正确层级
          element.style.zIndex = 'auto'

          // 更新状态
          isMinimized.value = false
          isScaling.value = false
          console.log('[useElementScale] 放大完成，恢复到原始状态')

          // 调用结束回调
          if (typeof options.onScaleEnd === 'function') {
            options.onScaleEnd('in', { x: 0, y: 0, scale: options.fromScale })
          }
        }
      })

      return true
    } catch (error) {
      console.error('[useElementScale] 放大失败:', error)
      isScaling.value = false
      return false
    }
  }

  /**
   * 设置最后缩放位置
   * @param {Object} position - 位置坐标 {x, y}
   */
  const setLastPosition = position => {
    if (position && typeof position.x === 'number' && typeof position.y === 'number') {
      lastPosition.value = { ...position }
      console.log('[useElementScale] 更新最后缩放位置:', lastPosition.value)
    }
  }

  /**
   * 测试是否可以缩放指定元素
   * @param {HTMLElement} element - 要测试的DOM元素
   * @returns {boolean} 测试结果
   */
  const testScale = element => {
    console.log('[useElementScale] 测试元素:', element)
    console.log('[useElementScale] 当前状态:', {
      isMinimized: isMinimized.value,
      isScaling: isScaling.value,
      lastPosition: lastPosition.value
    })
    return !!element
  }

  return {
    // 状态
    isScaling,
    isMinimized,
    lastPosition,
    isVisible,

    // 方法
    scaleOut,
    scaleIn,
    setLastPosition,
    testScale
  }
}
