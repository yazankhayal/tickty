import { defineStore } from 'pinia'
import { ref } from 'vue'
import { tmAPI } from '@/api/ticketmaster'

export const useEventsStore = defineStore('events', () => {
  const events = ref([])
  const currentEvent = ref(null)
  const eventOffers = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const pagination = ref({ page: 0, size: 20, totalElements: 0, totalPages: 0 })
  const filters = ref({ keyword: '', classificationName: '', city: '', countryCode: '' })

  async function fetchEvents(params = {}) {
    loading.value = true
    error.value = null
    try {
      const { data } = await tmAPI.searchEvents({
        size: 20,
        ...filters.value,
        ...params,
        keyword: params.keyword ?? filters.value.keyword,
      })
      events.value = data._embedded?.events || []
      pagination.value = data.page || {}
    } catch (err) {
      error.value = err.response?.data?.fault?.faultstring || 'Failed to load events'
      events.value = []
    } finally {
      loading.value = false
    }
  }

  async function fetchEvent(id) {
    loading.value = true
    error.value = null
    currentEvent.value = null
    try {
      const { data } = await tmAPI.getEvent(id)
      currentEvent.value = data
      await fetchEventOffers(id)
    } catch (err) {
      error.value = 'Event not found'
    } finally {
      loading.value = false
    }
  }

  async function fetchEventOffers(id) {
    try {
      const { data } = await tmAPI.getEventOffers(id)
      eventOffers.value = data
    } catch {
      eventOffers.value = null
    }
  }

  return { events, currentEvent, eventOffers, loading, error, pagination, filters, fetchEvents, fetchEvent }
})
