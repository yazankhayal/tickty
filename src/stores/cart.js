import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const isOpen = ref(false)

  const itemCount = computed(() => items.value.reduce((n, i) => n + i.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, i) => sum + (i.price * i.quantity), 0)
  )
  const fees = computed(() => subtotal.value * 0.15)
  const total = computed(() => subtotal.value + fees.value)

  function addToCart(event, offer, quantity = 1) {
    const key = `${event.id}-${offer.id}`
    const existing = items.value.find(i => i.key === key)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({
        key,
        eventId: event.id,
        eventName: event.name,
        eventDate: event.dates?.start?.localDate,
        eventImage: event.images?.[0]?.url,
        venueName: event._embedded?.venues?.[0]?.name,
        offerId: offer.id,
        offerName: offer.name,
        price: parseFloat(offer.priceRanges?.[0]?.min || offer.price || 0),
        quantity,
        currency: offer.priceRanges?.[0]?.currency || 'USD',
      })
    }
  }

  function removeItem(key) {
    items.value = items.value.filter(i => i.key !== key)
  }

  function updateQuantity(key, qty) {
    const item = items.value.find(i => i.key === key)
    if (item) {
      if (qty <= 0) removeItem(key)
      else item.quantity = qty
    }
  }

  function clearCart() {
    items.value = []
  }

  return { items, isOpen, itemCount, subtotal, fees, total, addToCart, removeItem, updateQuantity, clearCart }
})
