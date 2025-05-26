export const vOptionalScroll = {
  mounted(el, binding = { value: 200 }) {
    try {
      // 获取配置参数
      const config = typeof binding.value === 'object' ? binding.value : {}
      const {
        enabled = true, // 是否启用滚动功能
        speed = 45, // 滚动速度，数值越大越快
        direction = 'left', // 滚动方向：left, right
        hover = true, // 是否在鼠标悬停时暂停
        pauseTime = 1000, // 滑动停止后的暂停时间(毫秒)
        infinite = false, // 是否启用无缝无限循环
        manualScroll = true // 是否允许手动滑动
      } = config

      // 如果功能被禁用，直接返回
      if (!enabled) {
        return
      }

      // 处理惯性滑动配置
      let inertiaEnabled = true
      let inertiaForce = 1.0
      let inertiaThreshold = 0.1

      if (typeof config.inertia === 'boolean') {
        inertiaEnabled = config.inertia
      } else if (typeof config.inertia === 'object') {
        inertiaEnabled = config.inertia.enabled !== undefined ? config.inertia.enabled : true
        inertiaForce = config.inertia.force !== undefined ? config.inertia.force : 1.0
        inertiaThreshold = config.inertia.threshold !== undefined ? config.inertia.threshold : 0.1
      } else {
        // 兼容旧版配置
        inertiaForce = config.inertiaForce !== undefined ? config.inertiaForce : 1.0
        inertiaThreshold = config.inertiaThreshold !== undefined ? config.inertiaThreshold : 0.1
      }

      // 处理alternate配置（往复滚动）
      let alternateEnabled = false
      let alternatePauseTime = pauseTime

      if (typeof config.alternate === 'boolean') {
        alternateEnabled = config.alternate
      } else if (typeof config.alternate === 'object') {
        alternateEnabled = config.alternate.enabled !== undefined ? config.alternate.enabled : false
        alternatePauseTime =
          config.alternate.pauseTime !== undefined ? config.alternate.pauseTime : pauseTime
      }

      // 处理reset配置（重头开始滚动）
      let resetEnabled = !alternateEnabled && !infinite // 默认情况下，如果不是无限循环且不是往复滚动，则启用重头开始
      let resetStartPauseTime = pauseTime // 开头位置停留时间
      let resetEndPauseTime = pauseTime // 底部位置停留时间

      if (typeof config.reset === 'boolean') {
        resetEnabled = config.reset
      } else if (typeof config.reset === 'object') {
        resetEnabled = config.reset.enabled !== undefined ? config.reset.enabled : resetEnabled

        // 如果只提供了一个pauseTime，则两端使用相同的停留时间
        if (config.reset.pauseTime !== undefined) {
          resetStartPauseTime = config.reset.pauseTime
          resetEndPauseTime = config.reset.pauseTime
        }

        // 如果分别提供了startPauseTime和endPauseTime，则分别设置
        resetStartPauseTime =
          config.reset.startPauseTime !== undefined
            ? config.reset.startPauseTime
            : resetStartPauseTime
        resetEndPauseTime =
          config.reset.endPauseTime !== undefined ? config.reset.endPauseTime : resetEndPauseTime
      }

      // 设置容器样式
      el.style.overflow = 'hidden'

      // 获取滚动内容元素
      const scrollContent = el.children[0]
      if (!scrollContent) return

      // 设置滚动内容样式
      scrollContent.style.display = 'flex'
      scrollContent.style.flexWrap = 'nowrap'

      // 计算内容宽度和容器宽度
      const containerWidth = el.clientWidth
      const originalContentWidth = scrollContent.scrollWidth

      // 只有在启用无限循环或内容宽度小于容器宽度时才克隆内容
      if (infinite || originalContentWidth < containerWidth) {
        // 使用更安全的DOM克隆方式，而不是innerHTML
        const originalChildren = Array.from(scrollContent.children)

        // 使用深度克隆方法复制所有子元素
        originalChildren.forEach(child => {
          const clonedNode = child.cloneNode(true)
          scrollContent.appendChild(clonedNode)
        })
      }

      // 计算滚动步长
      const calculateScrollStep = () => {
        // 基于速度计算步长，速度越大，步长越大
        const baseStep = speed / 30 // 标准化步长
        return direction === 'right' ? -baseStep : baseStep
      }

      // 定义变量
      let isUsing = false // 是否介入操作；介入操作时暂停动画
      let isInertiaScrolling = false // 是否正在惯性滑动
      let scrollLeft = 0
      // 初始滚动方向
      let currentDirection = direction === 'right' ? -1 : 1
      let scrollStep = calculateScrollStep() // 使用计算的步长而不是固定值

      // 触摸滑动相关变量
      let touchStartX = 0
      let touchStartScrollLeft = 0
      let isTouching = false
      let lastTouchX = 0
      let lastTouchTime = 0
      let touchVelocity = 0 // 触摸速度，用于计算惯性
      let inertiaAnimationId = null
      let pauseTimeout = null
      let resetTimeout = null // 重置位置的计时器

      let isMouseDown = false
      let mouseStartX = 0
      let mouseStartScrollLeft = 0

      // 获取滚动内容的总宽度
      const getContentWidth = () => scrollContent.scrollWidth

      // ===== 封装不同的滚动模式处理函数 =====

      // 无限循环模式的边界处理
      const handleInfiniteScroll = position => {
        const contentWidth = getContentWidth()
        const halfWidth = contentWidth / 2

        if (position >= halfWidth) {
          // 不要立即重置位置，使用requestAnimationFrame确保DOM操作同步
          requestAnimationFrame(() => {
            scrollLeft = 0
            el.scrollLeft = 0
          })
          return position
        } else if (position < 0) {
          // 不要立即重置位置，使用requestAnimationFrame确保DOM操作同步
          requestAnimationFrame(() => {
            scrollLeft = halfWidth - 1
            el.scrollLeft = halfWidth - 1
          })
          return position
        }

        return position
      }

      // 往复滚动模式的边界处理
      const handleAlternateScroll = position => {
        const contentWidth = getContentWidth()

        if (position >= contentWidth - containerWidth) {
          // 到达右边界，改变方向
          currentDirection = -1
          scrollStep = -Math.abs(calculateScrollStep())

          // 如果配置了暂停时间，则暂停一段时间
          if (alternatePauseTime > 0) {
            isUsing = true // 暂停滚动
            resetTimeout = setTimeout(() => {
              isUsing = false // 恢复滚动
              resetTimeout = null
            }, alternatePauseTime)
          }

          return contentWidth - containerWidth
        } else if (position <= 0) {
          // 到达左边界，改变方向
          currentDirection = 1
          scrollStep = Math.abs(calculateScrollStep())

          // 如果配置了暂停时间，则暂停一段时间
          if (alternatePauseTime > 0) {
            isUsing = true // 暂停滚动
            resetTimeout = setTimeout(() => {
              isUsing = false // 恢复滚动
              resetTimeout = null
            }, alternatePauseTime)
          }

          return 0
        }

        return position
      }

      // 重头滚动模式的边界处理
      const handleResetScroll = position => {
        const contentWidth = getContentWidth()

        if (position >= contentWidth - containerWidth) {
          // 到达右边界，重置到起始位置并暂停
          isUsing = true // 暂停滚动

          // 在右边界停留指定时间
          resetTimeout = setTimeout(() => {
            // 重置到起始位置
            scrollLeft = 0
            el.scrollLeft = 0

            // 在起始位置再停留指定时间
            resetTimeout = setTimeout(() => {
              // 恢复原始方向
              currentDirection = direction === 'right' ? -1 : 1
              scrollStep = calculateScrollStep()
              isUsing = false // 恢复滚动
              resetTimeout = null
            }, resetStartPauseTime)
          }, resetEndPauseTime)

          return contentWidth - containerWidth // 先停在右边界
        } else if (position <= 0) {
          // 到达左边界，重置到末尾位置并暂停
          isUsing = true // 暂停滚动

          // 在左边界停留指定时间
          resetTimeout = setTimeout(() => {
            // 重置到末尾位置
            const endPosition = contentWidth - containerWidth
            scrollLeft = endPosition
            el.scrollLeft = endPosition

            // 在末尾位置再停留指定时间
            resetTimeout = setTimeout(() => {
              // 恢复原始方向
              currentDirection = direction === 'right' ? -1 : 1
              scrollStep = calculateScrollStep()
              isUsing = false // 恢复滚动
              resetTimeout = null
            }, resetEndPauseTime)
          }, resetStartPauseTime)

          return 0 // 先停在左边界
        }

        return position
      }

      // 处理滚动位置，根据模式选择不同的处理函数
      const handleScrollPosition = position => {
        if (infinite) {
          return handleInfiniteScroll(position)
        } else if (alternateEnabled) {
          return handleAlternateScroll(position)
        } else if (resetEnabled) {
          return handleResetScroll(position)
        } else {
          // 如果所有模式都未启用，则简单地限制在边界内
          const contentWidth = getContentWidth()
          if (position < 0) {
            return 0
          } else if (position > contentWidth - containerWidth) {
            return contentWidth - containerWidth
          }
          return position
        }
      }

      // 限制滚动位置在有效范围内（用于手动滑动）
      const limitScrollPosition = position => {
        if (!infinite) {
          const contentWidth = getContentWidth()
          if (position < 0) {
            return 0
          } else if (position > contentWidth - containerWidth) {
            return contentWidth - containerWidth
          }
        }
        return position
      }

      // 处理惯性滑动
      const handleInertiaScroll = (velocity, startPosition) => {
        if (!inertiaEnabled || Math.abs(velocity) <= inertiaThreshold) {
          // 如果惯性滑动被禁用或速度不足，直接返回
          return false
        }

        isInertiaScrolling = true
        scrollLeft = startPosition

        // 惯性系数 - 值越大惯性越强
        const inertiaFactor = 0.95

        // 初始惯性速度 - 应用惯性力度系数
        let inertiaVelocity = velocity * 15 * inertiaForce // 放大速度效果并应用力度系数

        // 惯性滑动的时间戳
        let lastInertiaTime = Date.now()

        // 惯性滑动动画
        const inertiaScroll = () => {
          const now = Date.now()
          const timeDelta = now - lastInertiaTime
          lastInertiaTime = now

          // 应用惯性，速度逐渐减小
          inertiaVelocity *= inertiaFactor

          // 计算这一帧要滚动的距离
          const scrollDelta = inertiaVelocity * timeDelta

          // 预先计算新的滚动位置
          let newScrollLeft = scrollLeft + scrollDelta

          // 如果不是无限循环模式，限制滚动范围
          if (!infinite) {
            const contentWidth = getContentWidth()
            const reachedLeftBoundary = newScrollLeft <= 0
            const reachedRightBoundary = newScrollLeft >= contentWidth - containerWidth

            if (reachedLeftBoundary) {
              newScrollLeft = 0
              isInertiaScrolling = false
              // 取消惯性滑动动画
              cancelAnimationFrame(inertiaAnimationId)
              inertiaAnimationId = null

              if (alternateEnabled) {
                // 往复滚动模式：改变方向
                currentDirection = 1
                scrollStep = Math.abs(calculateScrollStep())

                // 如果配置了暂停时间，则暂停一段时间
                if (alternatePauseTime > 0) {
                  isUsing = true // 暂停滚动
                  resetTimeout = setTimeout(() => {
                    isUsing = false // 恢复滚动
                    resetTimeout = null
                  }, alternatePauseTime)
                }
              } else if (resetEnabled) {
                // 重头滚动模式：在左边界停留指定时间后重置到末尾位置
                isUsing = true // 暂停滚动
                resetTimeout = setTimeout(() => {
                  // 重置到末尾位置
                  const endPosition = contentWidth - containerWidth
                  scrollLeft = endPosition
                  el.scrollLeft = endPosition

                  // 在末尾位置再停留指定时间
                  resetTimeout = setTimeout(() => {
                    // 恢复原始方向
                    currentDirection = direction === 'right' ? -1 : 1
                    scrollStep = calculateScrollStep()
                    isUsing = false // 恢复滚动
                    resetTimeout = null
                  }, resetEndPauseTime)
                }, resetStartPauseTime)
              }

              // 更新滚动位置并退出函数
              scrollLeft = newScrollLeft
              el.scrollLeft = scrollLeft
              return
            } else if (reachedRightBoundary) {
              newScrollLeft = contentWidth - containerWidth
              isInertiaScrolling = false
              // 取消惯性滑动动画
              cancelAnimationFrame(inertiaAnimationId)
              inertiaAnimationId = null

              if (alternateEnabled) {
                // 往复滚动模式：改变方向
                currentDirection = -1
                scrollStep = -Math.abs(calculateScrollStep())

                // 如果配置了暂停时间，则暂停一段时间
                if (alternatePauseTime > 0) {
                  isUsing = true // 暂停滚动
                  resetTimeout = setTimeout(() => {
                    isUsing = false // 恢复滚动
                    resetTimeout = null
                  }, alternatePauseTime)
                }
              } else if (resetEnabled) {
                // 重头滚动模式：在右边界停留指定时间后重置到起始位置
                isUsing = true // 暂停滚动
                resetTimeout = setTimeout(() => {
                  // 重置到起始位置
                  scrollLeft = 0
                  el.scrollLeft = 0

                  // 在起始位置再停留指定时间
                  resetTimeout = setTimeout(() => {
                    // 恢复原始方向
                    currentDirection = direction === 'right' ? -1 : 1
                    scrollStep = calculateScrollStep()
                    isUsing = false // 恢复滚动
                    resetTimeout = null
                  }, resetStartPauseTime)
                }, resetEndPauseTime)
              }

              // 更新滚动位置并退出函数
              scrollLeft = newScrollLeft
              el.scrollLeft = scrollLeft
              return
            }
          } else {
            // 无限循环模式
            const contentWidth = getContentWidth()
            const halfWidth = contentWidth / 2
            if (newScrollLeft >= halfWidth) {
              newScrollLeft = 0
            } else if (newScrollLeft < 0) {
              newScrollLeft = halfWidth - 1
            }
          }

          // 更新滚动位置
          scrollLeft = newScrollLeft
          el.scrollLeft = scrollLeft

          // 当速度足够小时，停止惯性滑动
          if (Math.abs(inertiaVelocity) < 0.01) {
            isInertiaScrolling = false
            // 取消惯性滑动动画
            cancelAnimationFrame(inertiaAnimationId)
            inertiaAnimationId = null

            // 惯性滑动结束后，设置暂停计时器
            pauseTimeout = setTimeout(() => {
              isUsing = false
              pauseTimeout = null
            }, pauseTime)

            return
          }

          // 继续惯性滑动
          inertiaAnimationId = requestAnimationFrame(inertiaScroll)
        }

        // 启动惯性滑动
        inertiaAnimationId = requestAnimationFrame(inertiaScroll)
        return true
      }

      // ===== 事件处理函数 =====

      const mouseEnterHandler = () => {
        isUsing = true
        // 清除任何现有的暂停计时器
        if (pauseTimeout) {
          clearTimeout(pauseTimeout)
          pauseTimeout = null
        }
        if (resetTimeout) {
          clearTimeout(resetTimeout)
          resetTimeout = null
        }
      }

      const mouseLeaveHandler = () => {
        // 从当前位置继续滚动
        scrollLeft = el.scrollLeft
        isUsing = false
      }

      // 触摸开始
      const touchStartHandler = e => {
        // 如果正在惯性滑动，取消它
        if (isInertiaScrolling && inertiaAnimationId) {
          cancelAnimationFrame(inertiaAnimationId)
          isInertiaScrolling = false
          inertiaAnimationId = null
        }

        isUsing = true
        isTouching = true
        touchStartX = e.touches[0].clientX
        lastTouchX = touchStartX
        lastTouchTime = Date.now()
        touchStartScrollLeft = el.scrollLeft
        touchVelocity = 0

        // 清除任何现有的计时器
        if (pauseTimeout) {
          clearTimeout(pauseTimeout)
          pauseTimeout = null
        }
        if (resetTimeout) {
          clearTimeout(resetTimeout)
          resetTimeout = null
        }
      }

      // 触摸移动
      const touchMoveHandler = e => {
        if (!isTouching) return

        const now = Date.now()
        const touchCurrentX = e.touches[0].clientX
        const timeDelta = now - lastTouchTime

        if (timeDelta > 0) {
          // 计算瞬时速度 (像素/毫秒)
          touchVelocity = (lastTouchX - touchCurrentX) / timeDelta
        }

        lastTouchX = touchCurrentX
        lastTouchTime = now

        // 计算滑动距离
        const touchDiff = touchStartX - touchCurrentX

        // 计算新的滚动位置
        let newScrollLeft = touchStartScrollLeft + touchDiff

        // 限制滚动位置在有效范围内
        if (!infinite) {
          const contentWidth = getContentWidth()
          if (newScrollLeft < 0) {
            newScrollLeft = 0
            // 阻止继续滑动
            touchVelocity = 0
          } else if (newScrollLeft > contentWidth - containerWidth) {
            newScrollLeft = contentWidth - containerWidth
            // 阻止继续滑动
            touchVelocity = 0
          }
        }

        // 应用滚动位置
        el.scrollLeft = newScrollLeft
      }

      // 触摸结束
      const touchEndHandler = () => {
        if (!isTouching) return

        isTouching = false

        // 从当前位置开始惯性滑动
        const currentPosition = el.scrollLeft

        // 无论是否启动惯性滑动，都更新 scrollLeft 为当前位置
        scrollLeft = currentPosition

        // 尝试启动惯性滑动
        const inertiaStarted = handleInertiaScroll(touchVelocity, currentPosition)

        // 如果惯性滑动未启动，直接设置暂停计时器
        if (!inertiaStarted) {
          pauseTimeout = setTimeout(() => {
            isUsing = false
            pauseTimeout = null
          }, pauseTime)
        }
      }

      const mouseDownHandler = e => {
        isMouseDown = true
        isUsing = true
        mouseStartX = e.clientX
        mouseStartScrollLeft = el.scrollLeft
        // 阻止默认行为，避免选中文字
        e.preventDefault()
      }
      const mouseMoveHandler = e => {
        if (!isMouseDown) return
        const diff = mouseStartX - e.clientX
        el.scrollLeft = mouseStartScrollLeft + diff
      }
      const mouseUpHandler = e => {
        isMouseDown = false
        isUsing = false
        scrollLeft = el.scrollLeft // 保证动画起点和你松手时一致
      }

      // 保存事件处理函数引用
      el._mouseenterHandler = mouseEnterHandler
      el._mouseleaveHandler = mouseLeaveHandler
      el._touchstartHandler = touchStartHandler
      el._touchmoveHandler = touchMoveHandler
      el._touchendHandler = touchEndHandler

      // 注册事件
      if (hover) {
        el.addEventListener('mouseenter', mouseEnterHandler, { passive: true })
        el.addEventListener('mouseleave', mouseLeaveHandler, { passive: true })
      }

      // 只有在允许手动滚动时才添加触摸事件监听
      if (manualScroll) {
        el.addEventListener('touchstart', touchStartHandler, { passive: true })
        el.addEventListener('touchmove', touchMoveHandler, { passive: true })
        el.addEventListener('touchend', touchEndHandler, { passive: true })
      } else {
        // 如果不允许手动滚动，添加阻止默认行为的处理函数
        // el._preventDefaultHandler = e => e.preventDefault()
        el.addEventListener('touchstart', el._preventDefaultHandler, { passive: false })
        el.addEventListener('touchmove', el._preventDefaultHandler, { passive: false })
      }

      // 注册鼠标事件
      el.addEventListener('mousedown', mouseDownHandler)
      window.addEventListener('mousemove', mouseMoveHandler)
      window.addEventListener('mouseup', mouseUpHandler)

      // 自动滚动动画函数
      const animate = () => {
        // 如果不允许手动滚动，或者当前没有用户交互和惯性滚动，则执行自动滚动
        if (!manualScroll || (!isUsing && !isInertiaScrolling)) {
          // 从当前位置继续滚动
          scrollLeft += scrollStep

          // 处理滚动位置
          scrollLeft = handleScrollPosition(scrollLeft)

          // 应用滚动
          el.scrollLeft = scrollLeft
        }

        // 继续动画
        requestAnimationFrame(animate)
      }

      // 启动动画
      requestAnimationFrame(animate)

      // 保存清理函数
      el._clearTimers = () => {
        if (pauseTimeout) {
          clearTimeout(pauseTimeout)
          pauseTimeout = null
        }
        if (resetTimeout) {
          clearTimeout(resetTimeout)
          resetTimeout = null
        }
        if (inertiaAnimationId) {
          cancelAnimationFrame(inertiaAnimationId)
          inertiaAnimationId = null
        }
      }
    } catch (error) {
      console.error('Error in vScroll directive:', error)
    }
  },

  unmounted(el) {
    try {
      // 清理计时器
      if (el._clearTimers) {
        el._clearTimers()
      }

      // 清理事件监听
      if (el._mouseenterHandler) {
        el.removeEventListener('mouseenter', el._mouseenterHandler)
      }
      if (el._mouseleaveHandler) {
        el.removeEventListener('mouseleave', el._mouseleaveHandler)
      }
      if (el._touchstartHandler) {
        el.removeEventListener('touchstart', el._touchstartHandler)
      }
      if (el._touchmoveHandler) {
        el.removeEventListener('touchmove', el._touchmoveHandler)
      }
      if (el._touchendHandler) {
        el.removeEventListener('touchend', el._touchendHandler)
      }
      // 移除阻止默认行为的事件监听
      if (el._preventDefaultHandler) {
        el.removeEventListener('touchstart', el._preventDefaultHandler)
        el.removeEventListener('touchmove', el._preventDefaultHandler)
      }

      // 清理鼠标事件监听
      if (el._mousedownHandler) {
        el.removeEventListener('mousedown', el._mousedownHandler)
      }
      if (el._mousemoveHandler) {
        window.removeEventListener('mousemove', el._mousemoveHandler)
      }
      if (el._mouseupHandler) {
        window.removeEventListener('mouseup', el._mouseupHandler)
      }
    } catch (error) {
      console.error('Error cleaning up vScroll directive:', error)
    }
  }
}
