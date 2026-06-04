<template>
  <header class="fixed top-0 inset-x-0 z-50 glass">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-2">
        <div class="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
          <img src="/src/assets/icon.png" alt="Logo">
        </div>
        <span class="font-display text-2xl text-white tracking-widest">Tickty</span>
      </RouterLink>

      <!-- Nav links -->
      <nav class="hidden md:flex items-center gap-1">
        <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to"
          class="btn-ghost text-sm"
          :class="{ 'text-white bg-white/5': $route.path.startsWith(link.to) && link.to !== '/' || $route.path === link.to }">
          {{ link.label }}
        </RouterLink>
      </nav>

      <!-- Right side -->
      <div class="flex items-center gap-3">
        <!-- Cart -->
        <button @click="cartStore.isOpen = true"
          class="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <svg class="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
          <span v-if="cartStore.itemCount > 0"
            class="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {{ cartStore.itemCount }}
          </span>
        </button>

        <!-- Auth -->
        <template v-if="authStore.isAuthenticated">
          <div class="relative" ref="userMenuRef">
            <button @click="userMenu = !userMenu"
              class="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
              <div class="w-7 h-7 bg-brand-500/20 border border-brand-500/40 rounded-full flex items-center justify-center">
                <span class="text-brand-400 text-xs font-bold">{{ userInitial }}</span>
              </div>
              <span class="hidden sm:block text-sm text-gray-300">{{ authStore.user?.name || 'Account' }}</span>
              <svg class="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
            <div v-if="userMenu"
              class="absolute right-0 top-full mt-2 w-44 bg-dark-700 border border-white/10 rounded-xl shadow-2xl overflow-hidden py-1">
              <RouterLink to="/orders" @click="userMenu=false"
                class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors">
                <span>🎫</span> My Orders
              </RouterLink>
              <hr class="border-white/5 my-1" />
              <button @click="handleLogout"
                class="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                <span>→</span> Logout
              </button>
            </div>
          </div>
        </template>
        <template v-else>
          <RouterLink to="/login" class="btn-ghost text-sm hidden sm:block">Login</RouterLink>
          <RouterLink to="/register" class="btn-primary text-sm py-2 px-4">Sign Up</RouterLink>
        </template>
        <RouterLink to="/contact" class="btn-ghost text-sm hidden sm:block">Contact</RouterLink>

        <!-- Mobile menu -->
        <button @click="mobileMenu = !mobileMenu" class="md:hidden p-2 rounded-lg hover:bg-white/5">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              :d="mobileMenu ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile nav -->
    <Transition name="slide-down">
      <div v-if="mobileMenu" class="md:hidden border-t border-white/5 bg-dark-800">
        <div class="px-4 py-3 flex flex-col gap-1">
          <RouterLink v-for="link in navLinks" :key="link.to" :to="link.to"
            @click="mobileMenu=false"
            class="px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
            {{ link.label }}
          </RouterLink>
        </div>
      </div>
    </Transition>
  </header>
  <div class="h-16"></div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const authStore = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()
const userMenu = ref(false)
const mobileMenu = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/attractions', label: 'Artists' },
  { to: '/venues', label: 'Venues' },
]

const userInitial = computed(() =>
  authStore.user?.name?.charAt(0).toUpperCase() || 'U'
)

async function handleLogout() {
  userMenu.value = false
  await authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.2s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
