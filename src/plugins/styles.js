import { _isPCDevice } from '@/utils'

/**
 * 设置应用样式
 * 统一管理所有样式导入，包括基础样式和设备特定样式
 */
export async function setupStyles() {
  try {
    // 首先导入基础样式重置
    await import('normalize.css')

    // 根据设备类型和路径判断是PC端还是移动端
    const currentPath = window?.location?.pathname || ''
    const isPC = _isPCDevice() || currentPath.includes('/pc/')

    if (isPC) {
      // PC端导入专用样式文件
      // cp
      await import('@/pc/styles/index.scss')
    } else {
      // 移动端导入标准样式文件
      await import('@/styles/index.scss')
    }
  } catch (error) {
    console.error('Failed to load styles:', error)
  }
}
