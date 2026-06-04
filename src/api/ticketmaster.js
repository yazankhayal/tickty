import axios from 'axios'

const TM_BASE = 'https://app.ticketmaster.com'
const API_KEY = import.meta.env.VITE_TM_API_KEY || 'YOUR_TM_API_KEY'

const tm = axios.create({ baseURL: TM_BASE })

export const tmAPI = {
  // Discovery API
  searchEvents(params = {}) {
    return tm.get('/discovery/v2/events.json', {
      params: { apikey: API_KEY, ...params }
    })
  },

  getEvent(id) {
    return tm.get(`/discovery/v2/events/${id}.json`, {
      params: { apikey: API_KEY }
    })
  },

  getEventImages(id) {
    return tm.get(`/discovery/v2/events/${id}/images.json`, {
      params: { apikey: API_KEY }
    })
  },

  searchAttractions(params = {}) {
    return tm.get('/discovery/v2/attractions.json', {
      params: { apikey: API_KEY, ...params }
    })
  },

  getAttraction(id) {
    return tm.get(`/discovery/v2/attractions/${id}.json`, {
      params: { apikey: API_KEY }
    })
  },

  searchVenues(params = {}) {
    return tm.get('/discovery/v2/venues.json', {
      params: { apikey: API_KEY, ...params }
    })
  },

  getVenue(id) {
    return tm.get(`/discovery/v2/venues/${id}.json`, {
      params: { apikey: API_KEY }
    })
  },

  searchClassifications(params = {}) {
    return tm.get('/discovery/v2/classifications.json', {
      params: { apikey: API_KEY, ...params }
    })
  },

  // Commerce API - Event Offers
  getEventOffers(eventId) {
    return tm.get(`/commerce/v2/events/${eventId}/offers.json`, {
      params: { apikey: API_KEY }
    })
  },
}
