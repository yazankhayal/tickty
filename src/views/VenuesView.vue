<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <h1 class="font-display text-5xl text-white tracking-wide mb-6">VENUES</h1>

    <div class="flex gap-3 mb-8 flex-wrap">
      <div class="relative flex-1 min-w-[200px]">
        <input v-model="keyword" @keyup.enter="search" placeholder="Search venues..."
          class="input-field" />
      </div>
      <input v-model="city" @keyup.enter="search" placeholder="City" class="input-field w-40" />
      <select v-model="countryCode" @change="search" class="input-field w-auto min-w-[130px]">
        <option value="">All Countries</option>
        <option value="US">United States</option>
        <option value="GB">United Kingdom</option>
        <option value="CA">Canada</option>
        <option value="AU">Australia</option>
      </select>
      <button @click="search" class="btn-primary">Search</button>
    </div>

    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <div v-for="i in 9" :key="i" class="skeleton h-44 rounded-2xl"></div>
    </div>

    <div v-else-if="venues.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      <RouterLink v-for="venue in venues" :key="venue.id"
        :to="`/events?keyword=${encodeURIComponent(venue.name)}`"
        class="card p-5 hover:-translate-y-1 transition-transform duration-300 group">
        <div class="flex gap-4">
          <div class="w-14 h-14 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <span class="text-2xl">🏟️</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white font-semibold group-hover:text-brand-300 transition-colors truncate">{{ venue.name }}</p>
            <p class="text-gray-400 text-sm mt-1">
              {{ [venue.city?.name, venue.state?.stateCode || venue.state?.name, venue.country?.countryCode].filter(Boolean).join(', ') }}
            </p>
            <p v-if="venue.address?.line1" class="text-gray-500 text-xs mt-0.5 truncate">{{ venue.address.line1 }}</p>
            <p v-if="venue.upcomingEvents?._total" class="text-brand-400 text-xs mt-2">
              {{ venue.upcomingEvents._total }} upcoming events
            </p>
          </div>
        </div>
        <div v-if="venue.generalInfo?.generalRule" class="mt-3 pt-3 border-t border-white/5">
          <p class="text-gray-500 text-xs line-clamp-2">{{ venue.generalInfo.generalRule }}</p>
        </div>
      </RouterLink>
    </div>

    <div v-else class="text-center py-24">
      <p class="text-5xl mb-4">🏟️</p>
      <p class="text-white font-semibold mb-1">No venues found</p>
      <p class="text-gray-500">Try a different search</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { tmAPI } from '@/api/ticketmaster'

const keyword = ref('')
const city = ref('')
const countryCode = ref('US')
const venues = ref([])
const loading = ref(false)

async function search() {
  loading.value = true
  try {
    const { data } = await tmAPI.searchVenues({ keyword: keyword.value, city: city.value, countryCode: countryCode.value, size: 20 })
    venues.value = data._embedded?.venues || []
  } catch { venues.value = [] }
  finally { loading.value = false }
}

onMounted(() => search())
</script>
