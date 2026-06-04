<template>
  <div class="py-20 px-4 max-w-lg mx-auto">
    <div class="text-center mb-8">
      <span class="text-xs uppercase tracking-widest text-brand-500 font-bold">Get In Touch</span>
      <h1 class="text-4xl font-extrabold text-white mt-2">Contact Support</h1>
      <p class="text-gray-400 text-sm mt-2">Have questions regarding ticket delivery or verification? Drop us a message.</p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6 bg-white/5 p-8 border border-white/5 rounded-2xl backdrop-blur-sm">
      <div>
        <label class="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Name</label>
        <input type="text" v-model="form.name" :disabled="isLoading" required
               class="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition disabled:opacity-50"
               :class="errors && errors['name'] ? 'border-brand-500 ' : ''"
               placeholder="John Doe">
        <p v-if="errors && errors['name']" class="font-bold text-red-400">{{ errors['name'] }}</p>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Email Address</label>
        <input type="email" v-model="form.email" :disabled="isLoading" required
               class="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition disabled:opacity-50"
               :class="errors && errors['email'] ? 'border-brand-500 ' : ''"
               placeholder="john@example.com">
        <p v-if="errors && errors['email']" class="font-bold text-red-400">{{ errors['email'] }}</p>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Subject</label>
        <input type="text" v-model="form.subject" :disabled="isLoading" required
               class="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition disabled:opacity-50"
               :class="errors && errors['subject'] ? 'border-brand-500 ' : ''"
               placeholder="How buy a tickets">
        <p v-if="errors && errors['subject']" class="font-bold text-red-400">{{ errors['subject'] }}</p>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">Message</label>
        <textarea rows="4" v-model="form.message" :disabled="isLoading" required
                  class="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition resize-none disabled:opacity-50"
                  :class="errors && errors['message'] ? 'border-brand-500 ' : ''"
                  placeholder="How can we help?"></textarea>
        <p v-if="errors && errors['message']" class="font-bold text-red-400">{{ errors['message'] }}</p>
      </div>

      <button
          type="submit"
          :disabled="isLoading || !isFormValid"
          class="w-full bg-brand-600 hover:bg-brand-500 active:scale-98 text-white font-semibold py-3 px-6 rounded-xl transition duration-150 shadow-lg shadow-brand-600/20 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
      >
        <span v-if="isLoading" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        <span>{{ isLoading ? 'Sending...' : 'Send Message' }}</span>
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { contactAPI } from '@/api/auth'

const isLoading = ref(false)
const errors = ref({})

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isFormValid = computed(() => {
  return form.name.trim() && form.email.trim() && form.subject.trim() && form.message.trim()
})

async function handleSubmit() {
  if (!isFormValid.value || isLoading.value) return

  isLoading.value = true
  try {
    const isOk = await contactAPI.sendContactForm({
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message
    })

    const data = isOk.data.data;
    const isSuccess = isOk.data.status === 'success';
    if(isSuccess){
      // Clear state data fields completely
      form.name = ''
      form.email = ''
      form.subject = ''
      form.message = ''
      errors.value = null
      alert(`Thanks ${form.name}! Your support ticket has been received.`)
    }
    else{
      for (const field in data) {
        for (const field in data) {
          if(data[field][0]){
            errors.value[field] = data[field][0];
          }
        }
      }
    }

  } catch (error) {
    console.error('Failed to dispatch contact message structure:', error)
    alert('Oops! Something went wrong transmitting the request. Please try again.')
  } finally {
    isLoading.value = false
  }
}
</script>