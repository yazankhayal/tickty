<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8">
    <h1 class="font-display text-5xl text-white tracking-wide mb-8">MY ORDERS</h1>

    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="skeleton h-32 rounded-2xl"></div>
    </div>

    <div v-else-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-300 text-sm">
      {{ error }}
    </div>

    <div v-else-if="orders.length" class="space-y-4">
      <div v-for="order in orders" :key="order.id"
        class="card p-5 hover:-translate-y-0.5 transition-transform duration-200">
        <div class="flex items-start justify-between gap-4 mb-4">
          <div>
            <p class="text-white font-semibold">Order #{{ order.id || order.orderId }}</p>
            <p class="text-gray-500 text-sm mt-0.5">{{ formatDate(order.createdAt || order.created_at) }}</p>
          </div>
          <span class="badge"
            :class="{
              'bg-emerald-500/20 text-emerald-300 border-emerald-500/30': order.status === 'completed' || order.status === 'confirmed',
              'bg-yellow-500/20 text-yellow-300 border-yellow-500/30': order.status === 'pending',
              'bg-red-500/20 text-red-300 border-red-500/30': order.status === 'cancelled',
              'bg-blue-500/20 text-blue-300 border-blue-500/30': !order.status,
            }">
            {{ order.status?.toUpperCase() || 'PROCESSING' }}
          </span>
        </div>

        <div v-if="order.items?.length" class="space-y-2 mb-4">
          <div v-for="item in order.items" :key="item.key || item.id"
            class="flex items-center gap-3 text-sm">
            <img v-if="item.eventImage" :src="item.eventImage" :alt="item.eventName"
              class="w-10 h-10 rounded-lg object-cover bg-dark-600" />
            <div class="flex-1 min-w-0">
              <p class="text-white truncate">{{ item.eventName }}</p>
              <p class="text-gray-500 text-xs">{{ item.offerName }} × {{ item.quantity }}</p>
            </div>
            <p class="text-white font-medium">{{ formatCurrency(item.price * item.quantity) }}</p>
          </div>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-white/5">
          <span class="text-gray-500 text-sm">Total</span>
          <span class="text-brand-400 font-bold">{{ formatCurrency(order.total) }}</span>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-24">
      <p class="text-5xl mb-4">📋</p>
      <p class="text-white font-semibold mb-2">No orders yet</p>
      <p class="text-gray-500 mb-6">Your ticket purchases will appear here</p>
      <RouterLink to="/events" class="btn-primary">Browse Events</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { orderAPI } from '@/api/auth'

const orders = ref([])
const loading = ref(false)
const error = ref(null)

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await orderAPI.getOrders()
    orders.value = data.orders || data || []
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to load orders'
  } finally {
    loading.value = false
  }
})
</script>
