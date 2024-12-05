import { defineStore } from 'pinia'

export const useScrollStore = defineStore('scroll', {
  state: () => ({
    homeScrollTop: 0
  }),
  actions: {
    setHomeScrollTop(position) {
      this.homeScrollTop = position
    }
  }
})
