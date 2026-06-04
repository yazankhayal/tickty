<template>
  <div class="min-h-screen bg-dark-900 noise-bg">
    <!-- Background glow -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden">
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl"></div>
      <div class="absolute top-1/3 -right-40 w-80 h-80 bg-brand-500/8 rounded-full blur-3xl"></div>
    </div>

    <AppNav />

    <main class="relative z-10">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
    <CartDrawer />
    <AppToast />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import AppNav from '@/components/common/AppNav.vue'
import CartDrawer from '@/components/cart/CartDrawer.vue'
import AppToast from '@/components/common/AppToast.vue'
import AppFooter from '@/components/common/AppFooter.vue'

const auth = useAuthStore()
onMounted(() => auth.fetchMe())
</script>

<style>
.page-enter-active, .page-leave-active { transition: opacity 0.25s, transform 0.25s; }
.page-enter-from { opacity: 0; transform: translateY(10px); }
.page-leave-to { opacity: 0; transform: translateY(-10px); }
.noise-bg::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
}
</style>
