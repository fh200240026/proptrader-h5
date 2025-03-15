/**
 * v-drag 自定义指令
 * 用法：v-drag="{ enabled: isMinimized, scaleFactor: 0.25, snapEnabled: true, boundaryPadding: 10 }"
 * 参数：
 * - enabled: 是否启用拖拽
 * - scaleFactor: 拖拽时的缩放比例
 * - snapEnabled: 是否启用边界吸附功能
 * - snapThreshold: 吸附的阈值距离（像素）
 * - boundaryPadding: 元素与视口边缘的安全距离（像素）
 * - onDragStart: 拖拽开始时的回调函数
 * - onDragEnd: 拖拽结束时的回调函数
 * - onClick: 点击时的回调函数
 */

export const vDrag = {
  // 当指令第一次绑定到元素时调用
  mounted(el, binding) {
    // 初始化拖拽数据
    const dragData = {
      enabled: false,
      scaleFactor: 1,
      initialX: 0,
      initialY: 0,
      startX: 0,
      startY: 0,
      lastX: 0, // 上次位置X
      lastY: 0, // 上次位置Y
      initialPosX: 0, // 初始屏幕位置X
      initialPosY: 0, // 初始屏幕位置Y
      isDragging: false,
      hasMoved: false,
      // 拖动的最小移动阈值（像素）
      moveThreshold: 5,
      // 是否启用吸附功能
      snapEnabled: false,
      // 吸附的阈值距离（像素）
      snapThreshold: 50,
      // 元素与视口边缘的安全距离（像素）
      boundaryPadding: 0,
      position: { x: 0, y: 0 },
      // 添加offsetX和offsetY来跟踪鼠标点击位置与元素左上角的偏移
      offsetX: 0,
      offsetY: 0
    }

    // 将数据存储在元素上
    el._vDrag = dragData

    // 设置样式
    el.style.cursor = 'move'
    el.style.userSelect = 'none'
    el.style.position = 'relative'
    el.style.touchAction = 'none'

    // 添加过渡效果，但初始时禁用
    el.style.transition = 'none'

    // 更新拖拽状态
    updateDragState(el, binding)

    // 添加事件监听器
    attachEvents(el)
  },

  // 当绑定值更新时调用
  updated(el, binding) {
    updateDragState(el, binding)
  },

  // 当指令从元素上解绑时调用
  unmounted(el) {
    detachEvents(el)
  }
}

// 更新拖拽状态
function updateDragState(el, binding) {
  const dragData = el._vDrag
  const value = binding.value || {}

  // 更新拖拽参数
  dragData.enabled = value.enabled !== undefined ? value.enabled : false
  dragData.scaleFactor = value.scaleFactor !== undefined ? value.scaleFactor : 1
  dragData.onDragStart = value.onDragStart
  dragData.onDragEnd = value.onDragEnd
  dragData.onClick = value.onClick

  // 更新吸附参数
  dragData.snapEnabled = value.snapEnabled !== undefined ? value.snapEnabled : false

  // 如果提供了自定义吸附阈值，使用它
  if (value.snapThreshold !== undefined) {
    dragData.snapThreshold = value.snapThreshold
  }

  // 如果提供了自定义边缘安全距离，使用它
  if (value.boundaryPadding !== undefined) {
    dragData.boundaryPadding = value.boundaryPadding
  }

  // 如果位置是从外部传入的，使用它
  if (value.position) {
    dragData.position = value.position
  }

  // 根据启用状态设置样式
  el.style.cursor = dragData.enabled ? 'move' : 'auto'

  // 添加一个数据属性用于CSS选择器
  el.dataset.dragEnabled = dragData.enabled
}

// 添加事件监听器
function attachEvents(el) {
  const dragData = el._vDrag

  // 鼠标按下事件处理函数
  const onMouseDown = e => {
    const dragData = el._vDrag

    // 如果拖拽未启用，直接返回
    if (!dragData.enabled) return

    // 阻止默认行为和事件冒泡
    e.preventDefault()
    e.stopPropagation()

    // 取消过渡效果，以便拖动时没有延迟
    el.style.transition = 'none'

    // 记录鼠标/触摸起始位置
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0
    dragData.startX = clientX
    dragData.startY = clientY

    // 获取元素当前位置 - 直接从DOM获取当前视觉位置
    const rect = el.getBoundingClientRect()
    dragData.initialPosX = rect.left
    dragData.initialPosY = rect.top

    // 获取元素相对位置 - 计算鼠标点击位置相对于元素左上角的偏移
    dragData.offsetX = clientX - rect.left
    dragData.offsetY = clientY - rect.top

    // 保存当前位置作为起始transform值
    dragData.initialX = dragData.position.x || 0
    dragData.initialY = dragData.position.y || 0

    // 保存最后位置
    dragData.lastX = dragData.initialPosX
    dragData.lastY = dragData.initialPosY

    // 标记拖动开始
    dragData.isDragging = true
    dragData.hasMoved = false

    // 调用拖拽开始回调
    if (typeof dragData.onDragStart === 'function') {
      dragData.onDragStart(dragData.position)
    }

    // 添加移动和释放事件监听
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('touchmove', onMouseMove, { passive: false })
    document.addEventListener('touchend', onMouseUp)
  }

  // 鼠标移动事件处理函数
  const onMouseMove = e => {
    const dragData = el._vDrag

    if (!dragData.isDragging) return

    // 阻止默认行为
    e.preventDefault()

    // 获取当前鼠标/触摸位置
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0
    const clientY = e.clientY || (e.touches && e.touches[0].clientY) || 0

    // 计算移动距离
    const deltaX = Math.abs(clientX - dragData.startX)
    const deltaY = Math.abs(clientY - dragData.startY)

    // 判断是否达到拖动阈值
    if (deltaX > dragData.moveThreshold || deltaY > dragData.moveThreshold) {
      dragData.hasMoved = true
    }

    // 如果已确认为拖动意图，则更新位置
    if (dragData.hasMoved) {
      // 计算新位置 - 直接基于初始位置和移动距离
      const newX = dragData.initialPosX + (clientX - dragData.startX)
      const newY = dragData.initialPosY + (clientY - dragData.startY)

      // 调整位置确保在视口内
      const adjustedPos = adjustPosition(el, newX, newY)

      // 转换为CSS transform使用的坐标
      // 由于我们直接在屏幕坐标系中移动元素，需要计算与初始定位的偏移
      const initialX = dragData.initialX
      const initialY = dragData.initialY

      // 获取当前元素位置与初始定位的差值
      const offsetX = adjustedPos.x - dragData.initialPosX + initialX
      const offsetY = adjustedPos.y - dragData.initialPosY + initialY

      // 更新元素位置
      updateElementPosition(el, offsetX, offsetY, dragData.scaleFactor)

      // 更新保存的位置
      dragData.position = { x: offsetX, y: offsetY }

      // 记录最新位置，用于下一次move事件
      dragData.lastX = adjustedPos.x
      dragData.lastY = adjustedPos.y
    }
  }

  // 鼠标释放事件处理函数
  const onMouseUp = e => {
    const dragData = el._vDrag

    if (!dragData.isDragging) return

    // 如果没有明显移动，视为点击
    if (!dragData.hasMoved) {
      if (typeof dragData.onClick === 'function') {
        dragData.onClick(e)
      }
    } else {
      // 只有当启用了吸附功能时，才执行吸附逻辑
      if (dragData.snapEnabled) {
        snapToEdge(el, dragData)
      }

      // 调用拖拽结束回调
      if (typeof dragData.onDragEnd === 'function') {
        dragData.onDragEnd(dragData.position)
      }
    }

    // 重置拖拽状态
    dragData.isDragging = false
    dragData.hasMoved = false

    // 移除事件监听
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
    document.removeEventListener('touchmove', onMouseMove)
    document.removeEventListener('touchend', onMouseUp)
  }

  // 存储事件处理函数
  el._vDrag.eventHandlers = {
    onMouseDown,
    onMouseMove,
    onMouseUp
  }

  // 添加事件监听
  el.addEventListener('mousedown', onMouseDown)
  el.addEventListener('touchstart', onMouseDown, { passive: false })
}

// 移除事件监听器
function detachEvents(el) {
  if (!el._vDrag || !el._vDrag.eventHandlers) return

  const { onMouseDown } = el._vDrag.eventHandlers

  el.removeEventListener('mousedown', onMouseDown)
  el.removeEventListener('touchstart', onMouseDown)
}

// 调整位置，确保在视口内
function adjustPosition(el, x, y) {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  // 获取元素尺寸
  const rect = el.getBoundingClientRect()
  const elementWidth = rect.width
  const elementHeight = rect.height

  const boundaryPadding = el._vDrag.boundaryPadding // 边缘安全距离
  let newX = x
  let newY = y

  // 边界检查 - 使用绝对坐标，确保不超出屏幕
  // 左边界检查
  if (newX < boundaryPadding) {
    newX = boundaryPadding
  }

  // 右边界检查 - 考虑元素宽度
  if (newX + elementWidth > viewportWidth - boundaryPadding) {
    newX = viewportWidth - elementWidth - boundaryPadding
  }

  // 上边界检查
  if (newY < boundaryPadding) {
    newY = boundaryPadding
  }

  // 下边界检查 - 考虑元素高度
  if (newY + elementHeight > viewportHeight - boundaryPadding) {
    newY = viewportHeight - elementHeight - boundaryPadding
  }

  return { x: newX, y: newY }
}

// 吸附到边缘函数
function snapToEdge(el, dragData) {
  // 获取当前元素位置
  const rect = el.getBoundingClientRect()
  const currentX = rect.left
  const currentY = rect.top
  const elementWidth = rect.width
  const elementHeight = rect.height

  // 获取视口尺寸
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  // 计算到各边界的距离
  const boundaryPadding = dragData.boundaryPadding // 边缘安全距离
  const distanceToLeft = currentX - boundaryPadding
  const distanceToRight = viewportWidth - boundaryPadding - (currentX + elementWidth)
  const distanceToTop = currentY - boundaryPadding
  const distanceToBottom = viewportHeight - boundaryPadding - (currentY + elementHeight)

  // 调试日志
  console.log('边界吸附调试：', {
    currentPos: { x: currentX, y: currentY },
    elementSize: { width: elementWidth, height: elementHeight },
    viewport: { width: viewportWidth, height: viewportHeight },
    distances: {
      left: distanceToLeft,
      right: distanceToRight,
      top: distanceToTop,
      bottom: distanceToBottom
    }
  })

  // 初始化最终吸附位置为当前位置
  let snapX = dragData.position.x
  let snapY = dragData.position.y

  // 找出最近的边界（左、右、上、下）
  const distances = [
    { edge: 'left', distance: distanceToLeft },
    { edge: 'right', distance: distanceToRight },
    { edge: 'top', distance: distanceToTop },
    { edge: 'bottom', distance: distanceToBottom }
  ]

  // 按距离排序，找出最近的边界
  distances.sort((a, b) => a.distance - b.distance)
  const nearestEdge = distances[0].edge

  console.log('最近的边界是:', nearestEdge, '距离:', distances[0].distance)

  // 只根据最近的一个边界来吸附
  switch (nearestEdge) {
    case 'left':
      // 吸附到左边界
      const leftX = boundaryPadding
      snapX = leftX - dragData.initialPosX + dragData.initialX
      console.log('吸附到左边界', { newX: leftX, snapX })
      break

    case 'right':
      // 吸附到右边界
      const rightX = viewportWidth - elementWidth - boundaryPadding
      snapX = rightX - dragData.initialPosX + dragData.initialX
      console.log('吸附到右边界', { newX: rightX, snapX })
      break

    case 'top':
      // 吸附到上边界
      const topY = boundaryPadding
      snapY = topY - dragData.initialPosY + dragData.initialY
      console.log('吸附到上边界', { newY: topY, snapY })
      break

    case 'bottom':
      // 吸附到下边界
      const bottomY = viewportHeight - elementHeight - boundaryPadding
      snapY = bottomY - dragData.initialPosY + dragData.initialY
      console.log('吸附到下边界', { newY: bottomY, snapY })
      break
  }

  console.log('执行吸附，新位置:', { snapX, snapY })

  try {
    // 清除任何现有的过渡效果
    if (el._vDrag.transitionTimeout) {
      clearTimeout(el._vDrag.transitionTimeout)
    }

    // 添加过渡效果
    el.style.transition = 'transform 0.3s ease-out'

    // 更新元素位置
    updateElementPosition(el, snapX, snapY, dragData.scaleFactor)

    // 更新存储的位置
    dragData.position = { x: snapX, y: snapY }

    // 延迟移除过渡效果
    el._vDrag.transitionTimeout = setTimeout(() => {
      el.style.transition = 'none'
    }, 300)
  } catch (error) {
    console.error('吸附动画执行错误:', error)
  }
}

// 更新元素位置 - 直接使用 x, y 坐标和缩放值
function updateElementPosition(el, x, y, scaleFactor) {
  // 直接设置transform
  el.style.transform = `translate(${x}px, ${y}px) scale(${scaleFactor})`
}
