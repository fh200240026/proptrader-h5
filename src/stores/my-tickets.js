import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ticketsGetLogApi } from '@/server/api/tickets-get-log'
import { ticketsCreateApi, ticketsReadApi } from '@/server/api/tickets-create'

export const useMyTicketsStore = defineStore('my-tickets', () => {
  // 状态
  const myTicketsData = ref({
    list: [],
    pageCount: 0,
    dataCount: 0
  })
  const loading = ref(false)
  const error = ref(null)

  // 获取工单列表数据
  const fetchMyTickets = async ({ page, limit }) => {
    try {
      loading.value = true
      error.value = null
      const { data } = await ticketsGetLogApi({ page, limit })
      myTicketsData.value = data
      return myTicketsData.value
    } catch (err) {
      console.error('Error fetching my tickets:', err)
      error.value = err
      throw err
    } finally {
      loading.value = false
    }
  }

  // 创建工单
  const addTicket = async ({ description }) => {
    try {
      const { data } = await ticketsCreateApi({
        describe: description
      })
      return data
    } catch (err) {
      console.error('Error creating ticket:', err)
      throw err
    }
  }

  // 工单已读
  const readTicket = async ticketId => {
    try {
      const { data } = await ticketsReadApi({
        ticketId
      })
      return data
    } catch (err) {
      console.error('Error creating ticket:', err)
      throw err
    }
  }

  return {
    myTicketsData,
    loading,
    error,
    fetchMyTickets,
    addTicket,
    readTicket
  }
})
