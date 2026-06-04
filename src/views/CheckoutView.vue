<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-8">
    <div class="mb-8">
      <RouterLink to="/" class="text-gray-400 hover:text-white text-sm flex items-center gap-1 transition-colors mb-3">
        ← Continue Shopping
      </RouterLink>
      <h1 class="font-display text-5xl text-white tracking-wide">CHECKOUT</h1>
    </div>

    <!-- Empty cart -->
    <div v-if="!cart.items.length" class="text-center py-24">
      <p class="text-5xl mb-4">🛒</p>
      <p class="text-white text-lg font-semibold mb-2">Your cart is empty</p>
      <RouterLink to="/events" class="btn-primary mt-4 inline-block">Browse Events</RouterLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <!-- Form -->
      <div class="lg:col-span-3 space-y-6">

        <!-- Step indicator -->
        <div class="flex items-center gap-3">
          <div v-for="(step, i) in steps" :key="i" class="flex items-center gap-2">
            <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
              :class="currentStep >= i ? 'bg-brand-500 text-white' : 'bg-dark-700 text-gray-500 border border-white/10'">
              {{ i + 1 }}
            </div>
            <span class="text-sm hidden sm:block" :class="currentStep >= i ? 'text-white' : 'text-gray-500'">
              {{ step }}
            </span>
            <div v-if="i < steps.length - 1" class="w-8 h-px bg-white/10"></div>
          </div>
        </div>

        <!-- Step 1: Attendee info -->
        <div v-if="currentStep === 0" class="bg-dark-700 rounded-2xl p-6 border border-white/5 space-y-4">
          <h3 class="text-white font-semibold text-lg">Attendee Information</h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-gray-400 text-xs mb-1.5 font-medium">FIRST NAME</label>
              <input v-model="attendee.firstName" type="text" placeholder="John" class="input-field" />
            </div>
            <div>
              <label class="block text-gray-400 text-xs mb-1.5 font-medium">LAST NAME</label>
              <input v-model="attendee.lastName" type="text" placeholder="Doe" class="input-field" />
            </div>
          </div>
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">EMAIL</label>
            <input v-model="attendee.email" type="email" :placeholder="authStore.user?.email || 'you@example.com'" class="input-field" />
          </div>
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">PHONE (optional)</label>
            <input v-model="attendee.phone" type="tel" placeholder="+1 (555) 000-0000" class="input-field" />
          </div>
          <button @click="currentStep = 1"
            :disabled="!attendee.firstName || !attendee.lastName || !attendee.email"
            class="btn-primary w-full justify-center flex mt-2">
            Continue to Payment →
          </button>
        </div>

        <!-- Step 2: Payment -->
        <div v-if="currentStep === 1" class="bg-dark-700 rounded-2xl p-6 border border-white/5 space-y-4">
          <h3 class="text-white font-semibold text-lg">Payment Details</h3>

          <div class="flex gap-3 p-3 bg-dark-600 rounded-xl">
            <button v-for="method in paymentMethods" :key="method.value"
              @click="payment.method = method.value"
              class="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all"
              :class="payment.method === method.value
                ? 'bg-brand-500 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5'">
              <span>{{ method.icon }}</span> {{ method.label }}
            </button>
          </div>

          <template v-if="payment.method === 'card'">
            <div>
              <label class="block text-gray-400 text-xs mb-1.5 font-medium">CARD NUMBER</label>
              <input v-model="payment.cardNumber" type="text" placeholder="4242 4242 4242 4242"
                maxlength="19" @input="formatCardNumber" class="input-field font-mono" />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-gray-400 text-xs mb-1.5 font-medium">EXPIRY DATE</label>
                <input v-model="payment.expiry" type="text" placeholder="MM / YY"
                  maxlength="7" @input="formatExpiry" class="input-field font-mono" />
              </div>
              <div>
                <label class="block text-gray-400 text-xs mb-1.5 font-medium">CVC</label>
                <input v-model="payment.cvc" type="text" placeholder="123"
                  maxlength="4" class="input-field font-mono" />
              </div>
            </div>
            <div>
              <label class="block text-gray-400 text-xs mb-1.5 font-medium">CARDHOLDER NAME</label>
              <input v-model="payment.name" type="text" placeholder="John Doe" class="input-field" />
            </div>
          </template>

          <template v-else>
            <div class="text-center py-8 text-gray-400">
              <p class="text-3xl mb-3">{{ paymentMethods.find(m=>m.value===payment.method)?.icon }}</p>
              <p class="text-sm">You'll be redirected to {{ payment.method === 'paypal' ? 'PayPal' : 'Apple Pay' }} to complete payment</p>
            </div>
          </template>

          <div class="flex gap-3 mt-2">
            <button @click="currentStep = 0" class="btn-ghost flex-1 justify-center flex">← Back</button>
            <button @click="currentStep = 2" :disabled="!isPaymentValid" class="btn-primary flex-1 justify-center flex">
              Review Order →
            </button>
          </div>
        </div>

        <!-- Step 3: Review & Place Order -->
        <div v-if="currentStep === 2" class="bg-dark-700 rounded-2xl p-6 border border-white/5 space-y-4">
          <h3 class="text-white font-semibold text-lg">Review Your Order</h3>

          <div class="space-y-3">
            <div v-for="item in cart.items" :key="item.key"
              class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl">
              <img v-if="item.eventImage" :src="item.eventImage" :alt="item.eventName"
                class="w-12 h-12 rounded-lg object-cover" />
              <div class="flex-1 min-w-0">
                <p class="text-white text-sm font-medium truncate">{{ item.eventName }}</p>
                <p class="text-gray-400 text-xs">{{ item.offerName }} × {{ item.quantity }}</p>
              </div>
              <p class="text-white font-semibold text-sm">{{ formatCurrency(item.price * item.quantity, item.currency) }}</p>
            </div>
          </div>

          <div class="p-3 bg-dark-600 rounded-xl space-y-1 text-sm">
            <div class="flex justify-between text-gray-400">
              <span>Subtotal</span><span>{{ formatCurrency(cart.subtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-400">
              <span>Service fees</span><span>{{ formatCurrency(cart.fees) }}</span>
            </div>
            <div class="flex justify-between text-white font-bold pt-2 border-t border-white/10">
              <span>Total</span><span class="text-brand-400">{{ formatCurrency(cart.total) }}</span>
            </div>
          </div>

          <div v-if="orderError" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-300 text-sm">
            {{ orderError }}
          </div>

          <div class="flex gap-3 mt-2">
            <button @click="currentStep = 1" class="btn-ghost flex-1 justify-center flex">← Back</button>
            <button @click="placeOrder" :disabled="loading"
              class="btn-primary flex-1 flex items-center justify-center gap-2">
              <svg v-if="loading" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              {{ loading ? 'Processing...' : `Pay ${formatCurrency(cart.total)}` }}
            </button>
          </div>
        </div>

        <!-- Step 4: Success -->
        <div v-if="currentStep === 3" class="bg-dark-700 rounded-2xl p-8 border border-white/5 text-center">
          <div class="w-16 h-16 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span class="text-3xl">✓</span>
          </div>
          <h3 class="font-display text-3xl text-white tracking-wide mb-2">ORDER CONFIRMED!</h3>
          <p class="text-gray-400 mb-6">Your tickets are on their way. Check your email for confirmation.</p>
          <p v-if="orderId" class="text-brand-400 font-mono text-sm mb-6">Order #{{ orderId }}</p>
          <div class="flex gap-3 justify-center">
            <RouterLink to="/orders" class="btn-outline">View Orders</RouterLink>
            <RouterLink to="/events" class="btn-primary">More Events</RouterLink>
          </div>
        </div>
      </div>

      <!-- Order summary sidebar -->
      <div class="lg:col-span-2">
        <div class="bg-dark-700 rounded-2xl p-5 border border-white/5 sticky top-24">
          <h3 class="text-white font-semibold mb-4">Order Summary</h3>
          <div class="space-y-3 mb-4">
            <div v-for="item in cart.items" :key="item.key" class="text-sm">
              <div class="flex justify-between gap-2">
                <span class="text-gray-300 truncate flex-1">{{ item.eventName }}</span>
                <span class="text-white font-medium flex-shrink-0">{{ formatCurrency(item.price * item.quantity, item.currency) }}</span>
              </div>
              <p class="text-gray-500 text-xs mt-0.5">{{ item.offerName }} × {{ item.quantity }}</p>
            </div>
          </div>
          <div class="space-y-1.5 border-t border-white/5 pt-4 text-sm">
            <div class="flex justify-between text-gray-400">
              <span>Subtotal</span><span>{{ formatCurrency(cart.subtotal) }}</span>
            </div>
            <div class="flex justify-between text-gray-400">
              <span>Fees</span><span>{{ formatCurrency(cart.fees) }}</span>
            </div>
            <div class="flex justify-between text-white font-bold pt-2 border-t border-white/5">
              <span>Total</span><span class="text-brand-400 text-base">{{ formatCurrency(cart.total) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { useToastStore } from '@/stores/toast'
import { orderAPI } from '@/api/auth'

const cart = useCartStore()
const authStore = useAuthStore()
const toast = useToastStore()

const currentStep = ref(0)
const steps = ['Attendee Info', 'Payment', 'Review']
const loading = ref(false)
const orderError = ref(null)
const orderId = ref(null)

const attendee = reactive({
  firstName: authStore.user?.name?.split(' ')?.[0] || '',
  lastName: authStore.user?.name?.split(' ')?.[1] || '',
  email: authStore.user?.email || '',
  phone: '',
})

const paymentMethods = [
  { value: 'card', icon: '💳', label: 'Card' },
  { value: 'paypal', icon: '🅿️', label: 'PayPal' },
  { value: 'apple', icon: '🍎', label: 'Apple Pay' },
]

const payment = reactive({
  method: 'card',
  cardNumber: '',
  expiry: '',
  cvc: '',
  name: '',
})

const isPaymentValid = computed(() => {
  if (payment.method !== 'card') return true
  return payment.cardNumber.replace(/\s/g,'').length >= 16 && payment.expiry.length >= 7 && payment.cvc.length >= 3 && payment.name
})

function formatCardNumber(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16)
  payment.cardNumber = v.replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4)
  if (v.length >= 2) v = v.slice(0,2) + ' / ' + v.slice(2)
  payment.expiry = v
}

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

async function placeOrder() {
  loading.value = true
  orderError.value = null
  try {
    const payload = {
      attendee,
      payment: { method: payment.method, last4: payment.cardNumber.slice(-4) },
      items: cart.items,
      total: cart.total,
      fees: cart.fees,
      currency: 'USD',
    }
    const { data } = await orderAPI.createOrder(payload)
    orderId.value = data.id || data.orderId
    cart.clearCart()
    currentStep.value = 3
    toast.success('Order placed successfully!')
  } catch (err) {
    orderError.value = err.response?.data?.message || 'Payment failed. Please try again.'
    toast.error('Order failed')
  } finally {
    loading.value = false
  }
}
</script>
