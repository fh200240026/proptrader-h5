// 导入PC端自定义指令
import { elLoading } from '@/pc/directives'

/**
 * 设置PC端专用指令
 * @param {import('vue').App} app Vue应用实例
 */
export function setupPCDirectives(app) {
  // 注册PC端专用的Element Plus版本的loading指令
  app.directive('el-loading', elLoading)
}
