<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <h1 class="font-display text-5xl text-white tracking-wide mb-6">ARTISTS</h1>

    <div class="flex gap-3 mb-8">
      <div class="relative flex-1 max-w-md">
        <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input v-model="keyword" @keyup.enter="search" placeholder="Search artists, bands, performers..."
          class="input-field pl-10" />
      </div>
      <button @click="search" class="btn-primary">Search</button>
    </div>

    <div v-if="loading" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      <div v-for="i in 15" :key="i" class="skeleton aspect-square rounded-2xl"></div>
    </div>

    <div v-else-if="attractions.length" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      <RouterLink v-for="att in attractions" :key="att.id" :to="`/events?keyword=${encodeURIComponent(att.name)}`"
        class="card group text-center p-4 hover:-translate-y-1 transition-transform duration-300">
        <div class="relative w-full aspect-square mb-3 rounded-xl overflow-hidden bg-dark-600">
          <img v-if="att.images?.[0]" :src="getImage(att)" :alt="att.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div v-else class="w-full h-full flex items-center justify-center text-4xl">🎤</div>
        </div>
        <p class="text-white text-sm font-semibold truncate">{{ att.name }}</p>
        <p class="text-gray-500 text-xs mt-0.5 truncate">
          {{ att.classifications?.[0]?.genre?.name || att.classifications?.[0]?.segment?.name || 'Artist' }}
        </p>
        <p v-if="att.upcomingEvents?._total" class="text-brand-400 text-xs mt-1">
          {{ att.upcomingEvents._total }} upcoming events
        </p>
      </RouterLink>
    </div>

    <div v-else class="text-center py-24">
      <p class="text-5xl mb-4">🎤</p>
      <p class="text-white font-semibold mb-1">No artists found</p>
      <p class="text-gray-500">Try a different search</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { tmAPI } from '@/api/ticketmaster'

const keyword = ref('')
const attractions = ref([])
const loading = ref(false)

function getImage(att) {
  return att.images?.find(img => img.ratio === '1_1')?.url || att.images?.[0]?.url
}

async function search() {
  loading.value = true
  try {
    const { data } = await tmAPI.searchAttractions({ keyword: keyword.value, size: 20, sort: 'relevance,desc' })
    attractions.value = data._embedded?.attractions || []
  } catch { attractions.value = [] }
  finally { loading.value = false }
}

onMounted(() => search())
</script>
