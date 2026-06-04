<template>
  <Teleport to="body">
    <!-- Overlay -->
    <Transition name="fade">
      <div v-if="cart.isOpen" @click="cart.isOpen = false"
        class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"></div>
    </Transition>

    <!-- Drawer -->
    <Transition name="slide-right">
      <div v-if="cart.isOpen"
        class="fixed right-0 top-0 h-full w-full max-w-md bg-dark-800 border-l border-white/5 z-[70] flex flex-col shadow-2xl">

        <!-- Header -->
        <div class="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div>
            <h2 class="font-display text-2xl text-white tracking-widest">CART</h2>
            <p class="text-gray-500 text-xs mt-0.5">{{ cart.itemCount }} item{{ cart.itemCount !== 1 ? 's' : '' }}</p>
          </div>
          <button @click="cart.isOpen = false"
            class="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Items -->
        <div class="flex-1 overflow-y-auto px-6 py-4">
          <div v-if="cart.items.length === 0" class="flex flex-col items-center justify-center h-full gap-4 text-center">
            <div class="w-20 h-20 bg-dark-700 rounded-2xl flex items-center justify-center">
              <svg class="w-10 h-10 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
            <div>
              <p class="text-white font-semibold">Your cart is empty</p>
              <p class="text-gray-500 text-sm mt-1">Add tickets to get started</p>
            </div>
            <button @click="cart.isOpen = false; $router.push('/events')"
              class="btn-outline text-sm mt-2">Browse Events</button>
          </div>

          <div v-else class="space-y-3">
            <TransitionGroup name="list">
              <div v-for="item in cart.items" :key="item.key"
                class="bg-dark-700 rounded-xl p-4 border border-white/5">
                <div class="flex gap-3">
                  <img v-if="item.eventImage" :src="item.eventImage" :alt="item.eventName"
                    class="w-14 h-14 rounded-lg object-cover flex-shrink-0 bg-dark-600" />
                  <div class="w-14 h-14 rounded-lg bg-dark-600 flex-shrink-0 flex items-center justify-center" v-else>
                    🎫
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-white text-sm font-medium truncate">{{ item.eventName }}</p>
                    <p class="text-gray-400 text-xs mt-0.5">{{ item.offerName }}</p>
                    <p v-if="item.venueName" class="text-gray-500 text-xs">{{ item.venueName }}</p>
                    <p v-if="item.eventDate" class="text-gray-500 text-xs">
                      {{ new Date(item.eventDate + 'T00:00:00').toLocaleDateString('en-US', {month:'short',day:'numeric',year:'numeric'}) }}
                    </p>
                  </div>
                </div>

                <div class="flex items-center justify-between mt-3">
                  <!-- Qty -->
                  <div class="flex items-center gap-2 bg-dark-600 rounded-lg p-1">
                    <button @click="cart.updateQuantity(item.key, item.quantity - 1)"
                      class="w-7 h-7 flex items-center justify-center rounded-md hover:bg-dark-500 text-gray-400 hover:text-white transition-colors text-lg">
                      −
                    </button>
                    <span class="w-5 text-center text-sm font-medium text-white">{{ item.quantity }}</span>
                    <button @click="cart.updateQuantity(item.key, item.quantity + 1)"
                      class="w-7 h-7 flex items-center justify-center rounded-md hover:bg-dark-500 text-gray-400 hover:text-white transition-colors text-lg">
                      +
                    </button>
                  </div>

                  <div class="flex items-center gap-3">
                    <span class="text-white font-semibold text-sm">
                      {{ formatCurrency(item.price * item.quantity, item.currency) }}
                    </span>
                    <button @click="cart.removeItem(item.key)"
                      class="p-1.5 rounded-lg hover:bg-red-500/20 text-gray-500 hover:text-red-400 transition-colors">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </TransitionGroup>
          </div>
        </div>

        <!-- Footer -->
        <div v-if="cart.items.length > 0" class="border-t border-white/5 px-6 py-5 space-y-4">
          <div class="space-y-2 text-sm">
            <div class="flex justify-between text-gray-400">
              <span>Subtotal</span><span>{{ formatCurrency(cart.subtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-400">
              <span>Service Fees</span><span>{{ formatCurrency(cart.fees) }}</span>
            </div>
            <div class="flex justify-between text-white font-semibold pt-2 border-t border-white/5">
              <span>Total</span><span class="text-brand-400">{{ formatCurrency(cart.total) }}</span>
            </div>
          </div>

          <button @click="goToCheckout" class="btn-primary w-full justify-center text-center">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const router = useRouter()

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

function goToCheckout() {
  cart.isOpen = false
  router.push('/checkout')
}
</script>

<style scoped>
.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.3s cubic-bezier(0.4,0,0.2,1); }
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(100%); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.list-enter-active, .list-leave-active { transition: all 0.2s; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(20px); }
</style>
