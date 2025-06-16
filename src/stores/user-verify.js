import { defineStore } from 'pinia'

export const useUserVerifyStore = defineStore('userVerify', {
  state: () => ({
    open: false, // 右上角verfiy弹窗
    openVerify: false, // 认证弹窗
    authStep: null
  })
})
