import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAnimationStore = defineStore('animation', () => {
  const hasHeaderAnimated = ref(false)

  function setHeaderAnimated(value) {
    hasHeaderAnimated.value = value
  }

  return { hasHeaderAnimated, setHeaderAnimated }
})
