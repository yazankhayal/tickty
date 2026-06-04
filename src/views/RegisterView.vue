<template>
  <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <div class="bg-dark-800 rounded-3xl border border-white/5 p-8 shadow-2xl">
        <div class="text-center mb-8">
          <div class="w-14 h-14 bg-brand-500/20 border border-brand-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg class="w-7 h-7 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.5 5H11l-5 7h4l-3 7 8-9h-4l4.5-5z"/>
            </svg>
          </div>
          <h1 class="font-display text-3xl text-white tracking-widest">JOIN NOW</h1>
          <p class="text-gray-500 text-sm mt-2">Create your free account</p>
        </div>

        <div v-if="authStore.error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-6 text-red-300 text-sm">
          {{ authStore.error }}
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">FULL NAME</label>
            <input v-model="form.name" type="text" placeholder="John Doe" class="input-field" />
          </div>
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">EMAIL</label>
            <input v-model="form.email" type="email" placeholder="you@example.com" class="input-field" />
          </div>
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">PASSWORD</label>
            <div class="relative">
              <input v-model="form.password" :type="showPass ? 'text' : 'password'"
                placeholder="At least 8 characters" class="input-field pr-10" />
              <button @click="showPass = !showPass"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                {{ showPass ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>
          <div>
            <label class="block text-gray-400 text-xs mb-1.5 font-medium">CONFIRM PASSWORD</label>
            <input v-model="form.confirmPassword" type="password" placeholder="Repeat password" class="input-field" />
            <p v-if="form.confirmPassword && form.password !== form.confirmPassword" class="text-red-400 text-xs mt-1">
              Passwords don't match
            </p>
          </div>

          <button @click="handleRegister"
            :disabled="authStore.loading || !isValid"
            class="btn-primary w-full flex items-center justify-center gap-2 mt-2">
            <svg v-if="authStore.loading" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            {{ authStore.loading ? 'Creating account...' : 'Create Account' }}
          </button>
        </div>

        <p class="text-center text-gray-500 text-sm mt-6">
          Already have an account?
          <RouterLink to="/login" class="text-brand-400 hover:underline ml-1">Sign in</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const showPass = ref(false)

const form = reactive({ name: '', email: '', password: '', confirmPassword: '' })
const isValid = computed(() =>
  form.name && form.email && form.password.length >= 8 && form.password === form.confirmPassword
)

async function handleRegister() {
  if (!isValid.value) return
  const ok = await authStore.register({ name: form.name, email: form.email, password: form.password })
  if (ok) router.push('/')
}
</script>
