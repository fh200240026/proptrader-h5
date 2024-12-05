export const vPseudoClass = {
  mounted(el, binding) {
    const { arg = 'before', value = '' } = binding
    el.setAttribute(`data-v-pseudo-class-${arg}`, value)
  }
}
