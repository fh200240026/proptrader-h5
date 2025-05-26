/**
 * 元素点击元素外，触发事件
 * 使用方式：v-outside="func"
 */
export const vOutside = {
  mounted(el, binding) {
    function eventHandler(e) {
      console.log(el, e)
      if (el.contains(e.target)) return false
      //   如果绑定的参数是函数，执行
      if (binding.value && typeof binding.value === 'function') {
        binding.value(e)
      }
    }

    // 摧毁前促销事件
    el.__click__outside_ = eventHandler

    // 添加事件监听
    document.addEventListener('click', eventHandler)
  },

  beforeUnmount(el) {
    // 移除事件监听
    document.removeEventListener('click', el.__click__outside_)
    // 删除属性
    delete el.__click__outside_
  }
}
