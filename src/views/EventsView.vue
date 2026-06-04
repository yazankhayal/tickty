<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <!-- Header + Filters -->
    <div class="mb-8">
      <h1 class="font-display text-5xl text-white tracking-wide mb-6">EVENTS</h1>

      <div class="flex flex-wrap gap-3">
        <!-- Search -->
        <div class="relative flex-1 min-w-[200px]">
          <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input v-model="filters.keyword" @keyup.enter="applyFilters"
            placeholder="Search events, artists..." class="input-field pl-10" />
        </div>

        <!-- Category -->
        <select v-model="filters.classificationName" @change="applyFilters"
          class="input-field w-auto min-w-[140px]">
          <option value="">All Categories</option>
          <option v-for="cat in categoryOptions" :key="cat" :value="cat">{{ cat }}</option>
        </select>

        <!-- City -->
        <input v-model="filters.city" @keyup.enter="applyFilters"
          placeholder="City" class="input-field w-40" />

        <!-- Country -->
        <select v-model="filters.countryCode" @change="applyFilters"
          class="input-field w-auto min-w-[130px]">
          <option value="">All Countries</option>
          <option value="US">United States</option>
          <option value="GB">United Kingdom</option>
          <option value="CA">Canada</option>
          <option value="AU">Australia</option>
          <option value="DE">Germany</option>
          <option value="FR">France</option>
        </select>

        <!-- Sort -->
        <select v-model="sort" @change="applyFilters" class="input-field w-auto min-w-[140px]">
          <option value="date,asc">Date: Soonest</option>
          <option value="date,desc">Date: Latest</option>
          <option value="name,asc">Name: A-Z</option>
          <option value="relevance,desc">Relevance</option>
        </select>

        <button @click="applyFilters" class="btn-primary">Search</button>
        <button @click="clearFilters" class="btn-ghost">Clear</button>
      </div>
    </div>

    <!-- Results count -->
    <p v-if="!eventsStore.loading && eventsStore.events.length" class="text-gray-500 text-sm mb-5">
      Showing {{ eventsStore.events.length }} of {{ eventsStore.pagination.totalElements?.toLocaleString() || '...' }} events
    </p>

    <!-- Error -->
    <div v-if="eventsStore.error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 text-red-300 text-sm">
      ⚠️ {{ eventsStore.error }}
    </div>

    <!-- Loading -->
    <div v-if="eventsStore.loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      <div v-for="i in 12" :key="i" class="skeleton h-72 rounded-2xl"></div>
    </div>

    <!-- Events grid -->
    <div v-else-if="eventsStore.events.length"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      <EventCard v-for="event in eventsStore.events" :key="event.id" :event="event" />
    </div>

    <!-- Empty state -->
    <div v-else class="text-center py-24">
      <p class="text-5xl mb-4">🔍</p>
      <p class="text-white text-lg font-semibold mb-2">No events found</p>
      <p class="text-gray-500 mb-6">Try adjusting your search filters</p>
      <button @click="clearFilters" class="btn-outline">Clear Filters</button>
    </div>

    <!-- Pagination -->
    <div v-if="eventsStore.pagination.totalPages > 1 && !eventsStore.loading"
      class="flex items-center justify-center gap-2 mt-10">
      <button @click="changePage(currentPage - 1)" :disabled="currentPage === 0"
        class="btn-ghost disabled:opacity-40">← Prev</button>
      <div class="flex gap-1">
        <button v-for="p in visiblePages" :key="p"
          @click="changePage(p - 1)"
          class="w-9 h-9 rounded-lg text-sm transition-colors"
          :class="p - 1 === currentPage
            ? 'bg-brand-500 text-white font-semibold'
            : 'text-gray-400 hover:bg-white/5 hover:text-white'">
          {{ p }}
        </button>
      </div>
      <button @click="changePage(currentPage + 1)" :disabled="currentPage >= eventsStore.pagination.totalPages - 1"
        class="btn-ghost disabled:opacity-40">Next →</button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useEventsStore } from '@/stores/events'
import EventCard from '@/components/common/EventCard.vue'

const route = useRoute()
const router = useRouter()
const eventsStore = useEventsStore()

const currentPage = ref(0)
const sort = ref('date,asc')

const filters = reactive({
  keyword: route.query.keyword || '',
  classificationName: route.query.classificationName || '',
  city: route.query.city || '',
  countryCode: route.query.countryCode || '',
})

const categoryOptions = ['Music', 'Sports', 'Arts & Theatre', 'Comedy', 'Family', 'Film', 'Miscellaneous']

const visiblePages = computed(() => {
  const total = eventsStore.pagination.totalPages || 1
  const cur = currentPage.value + 1
  const pages = []
  const start = Math.max(1, cur - 2)
  const end = Math.min(total, cur + 2)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function applyFilters() {
  currentPage.value = 0
  router.replace({ query: { ...filters } })
  loadEvents()
}

function clearFilters() {
  Object.assign(filters, { keyword: '', classificationName: '', city: '', countryCode: '' })
  sort.value = 'date,asc'
  currentPage.value = 0
  loadEvents()
}

function changePage(p) {
  currentPage.value = p
  loadEvents()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function loadEvents() {
  eventsStore.fetchEvents({
    ...filters,
    sort: sort.value,
    page: currentPage.value,
    size: 20,
    includeTest:'no'
  })
}

onMounted(loadEvents)
</script>
