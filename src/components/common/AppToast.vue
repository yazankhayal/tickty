<template>
  <Teleport to="body">
    <div class="fixed bottom-6 right-6 z-[999] flex flex-col gap-3 pointer-events-none">
      <TransitionGroup name="toast">
        <div
          v-for="toast in store.toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl min-w-[280px] max-w-sm"
          :class="{
            'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300': toast.type === 'success',
            'bg-red-500/20 border border-red-500/40 text-red-300': toast.type === 'error',
            'bg-blue-500/20 border border-blue-500/40 text-blue-300': toast.type === 'info',
          }"
        >
          <span class="text-lg">
            {{ toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ' }}
          </span>
          <span class="text-sm font-medium">{{ toast.message }}</span>
          <button @click="store.remove(toast.id)" class="ml-auto opacity-60 hover:opacity-100">✕</button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToastStore } from '@/stores/toast'
const store = useToastStore()
</script>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from { opacity: 0; transform: translateX(100%); }
.toast-leave-to { opacity: 0; transform: translateX(100%); }
</style>
