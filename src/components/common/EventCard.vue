<template>
  <RouterLink :to="`/events/${event.id}`" class="card group block hover:-translate-y-1 transition-transform duration-300">
    <!-- Image -->
    <div class="relative h-48 overflow-hidden bg-dark-600">
      <img v-if="image" :src="image" :alt="event.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-12 h-12 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
        </svg>
      </div>
      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent"></div>
      <!-- Genre badge -->
      <div v-if="genre" class="absolute top-3 left-3">
        <span class="badge bg-brand-500/20 text-brand-300 border border-brand-500/30">{{ genre }}</span>
      </div>
      <!-- Date badge -->
      <div v-if="dateInfo" class="absolute bottom-3 left-3">
        <span class="badge bg-dark-900/80 text-white backdrop-blur-sm">
          📅 {{ dateInfo }}
        </span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4">
      <h3 class="font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-brand-300 transition-colors mb-2">
        {{ event.name }}
      </h3>

      <div class="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
        <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        <span class="truncate">{{ venue || 'Venue TBA' }}</span>
      </div>

      <div class="flex items-center justify-between">
        <div v-if="priceRange" class="text-xs">
          <span class="text-gray-500">From</span>
          <span class="text-brand-400 font-semibold ml-1">{{ priceRange }}</span>
        </div>
        <div v-else class="text-xs text-gray-500">Price TBA</div>
        <span class="text-brand-400 text-xs group-hover:translate-x-0.5 transition-transform duration-200">→</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ event: { type: Object, required: true } })

const image = computed(() =>
  props.event.images?.find(img => img.ratio === '16_9' && img.width > 500)?.url ||
  props.event.images?.[0]?.url
)

const genre = computed(() =>
  props.event.classifications?.[0]?.segment?.name ||
  props.event.classifications?.[0]?.genre?.name
)

const venue = computed(() =>
  props.event._embedded?.venues?.[0]?.name
)

const dateInfo = computed(() => {
  const d = props.event.dates?.start?.localDate
  if (!d) return null
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
})

const priceRange = computed(() => {
  const pr = props.event.priceRanges?.[0]
  if (!pr) return null
  const curr = new Intl.NumberFormat('en-US', { style: 'currency', currency: pr.currency || 'USD', minimumFractionDigits: 0 })
  if (pr.min === pr.max) return curr.format(pr.min)
  return `${curr.format(pr.min)}+`
})
</script>
