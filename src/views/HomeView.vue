<template>
  <div>
    <!-- Hero -->
    <section class="relative min-h-[85vh] flex overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900"></div>
        <div class="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-600/5 rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-500/8 rounded-full blur-[80px]"></div>
        <!-- Ticket pattern -->
        <div class="absolute inset-0 opacity-5" style="background-image: repeating-linear-gradient(45deg, #ff1744 0px, #ff1744 1px, transparent 1px, transparent 60px)"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div class="max-w-3xl">
          <div class="flex items-center gap-2 mb-6">
            <span class="badge bg-brand-500/20 border border-brand-500/30 text-brand-300">🔴 LIVE NOW</span>
            <span class="text-gray-500 text-sm">Thousands of events worldwide</span>
          </div>
          <h1 class="font-display text-7xl sm:text-8xl md:text-9xl text-white leading-none tracking-wider mb-6">
            FIND YOUR<br /><span class="text-gradient">NEXT SHOW</span>
          </h1>
          <p class="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
            Discover concerts, sports, theatre and more. Get tickets to the best live events
            happening near you and around the world.
          </p>

          <!-- Search bar -->
          <div class="flex gap-3 flex-wrap">
            <div class="flex-1 min-w-[200px] relative">
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input v-model="searchQuery" @keyup.enter="handleSearch"
                placeholder="Search events, artists, venues..."
                class="input-field pl-11 py-4 rounded-xl text-base" />
            </div>
            <button @click="handleSearch" class="btn-primary px-8 py-4 text-base">
              Search
            </button>
          </div>

          <!-- Quick categories -->
          <div class="flex flex-wrap gap-2 mt-5">
            <button v-for="cat in categories" :key="cat.name"
              @click="browseCategory(cat)"
              class="px-4 py-2 rounded-full text-sm border border-white/10 text-gray-400 hover:border-brand-500/50 hover:text-brand-300 transition-all duration-200 bg-white/2">
              {{ cat.icon }} {{ cat.name }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Events -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div class="flex items-end justify-between mb-8">
        <div>
          <p class="text-brand-500 text-xs font-mono font-medium tracking-widest uppercase mb-1">FEATURED</p>
          <h2 class="font-display text-4xl text-white tracking-wide">HOT THIS WEEK</h2>
        </div>
        <RouterLink to="/events" class="btn-ghost text-sm hidden sm:block">View All →</RouterLink>
      </div>

      <div v-if="eventsStore.loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="i in 8" :key="i" class="skeleton h-64 rounded-2xl"></div>
      </div>

      <div v-else-if="eventsStore.events.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <EventCard v-for="event in eventsStore.events.slice(0, 8)" :key="event.id" :event="event" />
      </div>

      <div v-else class="text-center py-20 text-gray-500">
        <p class="text-4xl mb-3">🎭</p>
        <p>No events found. <button @click="loadFeatured" class="text-brand-400 hover:underline">Try again</button></p>
      </div>
    </section>

    <!-- Promo Banner -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div class="relative bg-gradient-to-r from-brand-600/20 to-brand-500/10 rounded-3xl border border-brand-500/20 overflow-hidden p-8 md:p-12">
        <div class="absolute right-0 top-0 w-64 h-full opacity-10" style="background: radial-gradient(circle at 80% 50%, #ff1744, transparent 60%)"></div>
        <div class="relative z-10 max-w-lg">
          <span class="badge bg-brand-500/30 text-brand-200 border border-brand-400/30 mb-4">🎟️ EXCLUSIVE ACCESS</span>
          <h3 class="font-display text-4xl text-white tracking-wide mb-3">GET THE BEST SEATS</h3>
          <p class="text-gray-300 mb-6 leading-relaxed">
            Exclusive presales, and personalised event recommendations.
          </p>
          <RouterLink to="/events" class="btn-primary">
            Browse Events
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEventsStore } from '@/stores/events'
import { useAuthStore } from '@/stores/auth'
import EventCard from '@/components/common/EventCard.vue'

const router = useRouter()
const eventsStore = useEventsStore()
const authStore = useAuthStore()
const searchQuery = ref('')

const categories = [
  { name: 'Music', icon: '🎵', value: 'Music' },
  { name: 'Sports', icon: '⚽', value: 'Sports' },
  { name: 'Arts', icon: '🎭', value: 'Arts & Theatre' },
  { name: 'Comedy', icon: '😂', value: 'Comedy' },
  { name: 'Family', icon: '👨‍👩‍👧', value: 'Family' },
]

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ name: 'Events', query: { keyword: searchQuery.value } })
  }
}

function browseCategory(cat) {
  router.push({ name: 'Events', query: { classificationName: cat.value } })
}

function loadFeatured() {
  eventsStore.fetchEvents({ sort: 'date,asc', size: 20 })
}

onMounted(loadFeatured)
</script>
