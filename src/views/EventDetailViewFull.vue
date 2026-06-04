<template>
  <div>
    <!-- Loading -->
    <div v-if="eventsStore.loading" class="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div class="skeleton h-80 rounded-2xl mb-8"></div>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-4">
          <div class="skeleton h-10 w-3/4 rounded-xl"></div>
          <div class="skeleton h-6 w-1/2 rounded-xl"></div>
          <div class="skeleton h-40 rounded-xl"></div>
        </div>
        <div class="skeleton h-80 rounded-2xl"></div>
      </div>
    </div>

    <!-- Error -->
    <div v-else-if="eventsStore.error" class="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p class="text-5xl mb-4">😕</p>
      <p class="text-white text-xl font-semibold mb-2">{{ eventsStore.error }}</p>
      <RouterLink to="/events" class="btn-outline mt-4">← Back to Events</RouterLink>
    </div>

    <template v-else-if="event">
      <!-- Hero image -->
      <div class="relative h-72 sm:h-96 overflow-hidden bg-dark-800">
        <img v-if="heroImage" :src="heroImage" :alt="event.name"
          class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6">
          <RouterLink to="/events" class="text-gray-400 hover:text-white text-sm flex items-center gap-1 mb-3 transition-colors w-fit">
            ← Back to Events
          </RouterLink>
          <div class="flex flex-wrap gap-2 mb-3">
            <span v-for="cls in event.classifications?.slice(0,2)" :key="cls.segment?.id"
              class="badge bg-brand-500/20 border border-brand-500/30 text-brand-200">
              {{ cls.segment?.name }}
              <template v-if="cls.genre?.name && cls.genre.name !== 'Undefined'"> · {{ cls.genre.name }}</template>
            </span>
          </div>
          <h1 class="font-display text-4xl sm:text-5xl text-white tracking-wide leading-none">{{ event.name }}</h1>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <!-- Main content -->
          <div class="lg:col-span-2 space-y-6">

            <!-- Key info -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <!-- Date -->
              <div class="bg-dark-700 rounded-xl p-4 border border-white/5">
                <p class="text-gray-500 text-xs mb-1">DATE & TIME</p>
                <p class="text-white font-semibold text-sm">{{ formattedDate }}</p>
                <p v-if="event.dates?.start?.localTime" class="text-brand-400 text-xs mt-0.5">
                  {{ formatTime(event.dates.start.localTime) }}
                </p>
              </div>
              <!-- Venue -->
              <div class="bg-dark-700 rounded-xl p-4 border border-white/5 sm:col-span-2">
                <p class="text-gray-500 text-xs mb-1">VENUE</p>
                <p class="text-white font-semibold text-sm">{{ venue?.name || 'TBA' }}</p>
                <p v-if="venue" class="text-gray-400 text-xs mt-0.5">
                  {{ [venue.city?.name, venue.state?.stateCode, venue.country?.countryCode].filter(Boolean).join(', ') }}
                </p>
              </div>
            </div>

            <!-- Description -->
            <div v-if="event.info || event.pleaseNote" class="bg-dark-700 rounded-xl p-5 border border-white/5">
              <h3 class="text-white font-semibold mb-3">About This Event</h3>
              <p v-if="event.info" class="text-gray-300 text-sm leading-relaxed">{{ event.info }}</p>
              <div v-if="event.pleaseNote" class="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <p class="text-yellow-200 text-xs"><span class="font-semibold">Note: </span>{{ event.pleaseNote }}</p>
              </div>
            </div>

            <!-- Seatmap -->
            <div v-if="event.seatmap?.staticUrl" class="bg-dark-700 rounded-xl p-5 border border-white/5">
              <h3 class="text-white font-semibold mb-3">Seat Map</h3>
              <img :src="event.seatmap.staticUrl" alt="Seat Map" class="w-full rounded-lg" />
            </div>

            <!-- Ticket Offers -->
            <div class="bg-dark-700 rounded-xl p-5 border border-white/5">
              <h3 class="text-white font-semibold mb-4">Available Tickets</h3>

              <div v-if="loadingOffers" class="space-y-3">
                <div v-for="i in 3" :key="i" class="skeleton h-16 rounded-xl"></div>
              </div>

              <div v-else-if="offers.length" class="space-y-3">
                <div v-for="offer in offers" :key="offer.id"
                  class="flex items-center justify-between p-4 bg-dark-600 rounded-xl border border-white/5 hover:border-brand-500/30 transition-all">
                  <div>
                    <p class="text-white text-sm font-medium">{{ offer.name }}</p>
                    <p v-if="offer.description" class="text-gray-400 text-xs mt-0.5">{{ offer.description }}</p>
                    <div class="flex gap-2 mt-1.5">
                      <span v-if="offer.attributes?.some(a => a.code === 'RESALE')"
                        class="badge bg-orange-500/20 text-orange-300 border border-orange-500/20 text-xs">Resale</span>
                      <span v-if="offer.type" class="badge bg-blue-500/20 text-blue-300 border border-blue-500/20 text-xs">
                        {{ offer.type }}
                      </span>
                    </div>
                  </div>
                  <div class="text-right flex items-center gap-3">
                    <div>
                      <p class="text-brand-400 font-bold text-sm">{{ formatOfferPrice(offer) }}</p>
                      <p v-if="offer.priceRanges?.length > 1 || (offer.priceRanges?.[0]?.min !== offer.priceRanges?.[0]?.max)"
                        class="text-gray-500 text-xs">price range</p>
                    </div>
                    <button @click="addToCart(offer)"
                      class="btn-primary text-xs py-2 px-4">
                      Add
                    </button>
                  </div>
                </div>
              </div>

              <div v-else class="text-center py-8 text-gray-500 text-sm">
                <p class="text-2xl mb-2">🎟️</p>
                <p>No offers available via the API at this time.</p>
                <a v-if="event.url" :href="event.url" target="_blank"
                  class="text-brand-400 hover:underline text-sm mt-2 inline-block">
                  View on Ticketmaster →
                </a>
              </div>
            </div>

            <!-- Attractions / Artists -->
            <div v-if="event._embedded?.attractions?.length" class="bg-dark-700 rounded-xl p-5 border border-white/5">
              <h3 class="text-white font-semibold mb-4">Artists & Performers</h3>
              <div class="flex flex-wrap gap-3">
                <RouterLink v-for="att in event._embedded.attractions" :key="att.id"
                  :to="`/attractions`"
                  class="flex items-center gap-3 p-3 bg-dark-600 rounded-xl hover:bg-dark-500 transition-colors">
                  <img v-if="att.images?.[0]" :src="att.images[0].url" :alt="att.name"
                    class="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p class="text-white text-sm font-medium">{{ att.name }}</p>
                    <p class="text-gray-500 text-xs">{{ att.classifications?.[0]?.genre?.name }}</p>
                  </div>
                </RouterLink>
              </div>
            </div>
          </div>

          <!-- Sidebar: Buy tickets CTA + details -->
          <div class="space-y-4">
            <div class="bg-dark-700 rounded-2xl p-5 border border-white/5 sticky top-24">
              <div v-if="priceRange" class="mb-4">
                <p class="text-gray-500 text-xs mb-1">TICKET PRICES</p>
                <p class="text-3xl font-bold text-white">{{ priceRange }}</p>
                <p class="text-gray-500 text-xs mt-1">+ fees at checkout</p>
              </div>

              <div v-if="event.dates?.status?.code" class="mb-4">
                <span class="badge"
                  :class="{
                    'bg-emerald-500/20 text-emerald-300 border-emerald-500/30': event.dates.status.code === 'onsale',
                    'bg-yellow-500/20 text-yellow-300 border-yellow-500/30': event.dates.status.code === 'offsale',
                    'bg-red-500/20 text-red-300 border-red-500/30': event.dates.status.code === 'cancelled',
                    'bg-blue-500/20 text-blue-300 border-blue-500/30': event.dates.status.code === 'rescheduled',
                  }">
                  {{ event.dates.status.code.toUpperCase() }}
                </span>
              </div>

              <a v-if="event.url" :href="event.url" target="_blank" class="btn-primary w-full text-center block mb-3">
                Buy on Ticketmaster ↗
              </a>

              <div class="space-y-2.5 text-sm mt-4">
                <div v-if="formattedDate" class="flex gap-2 items-start">
                  <span class="text-lg">📅</span>
                  <div>
                    <p class="text-gray-500 text-xs">Date</p>
                    <p class="text-white text-sm">{{ formattedDate }}</p>
                  </div>
                </div>
                <div v-if="venue" class="flex gap-2 items-start">
                  <span class="text-lg">📍</span>
                  <div>
                    <p class="text-gray-500 text-xs">Venue</p>
                    <p class="text-white text-sm">{{ venue.name }}</p>
                    <p class="text-gray-400 text-xs">{{ venue.address?.line1 }}</p>
                  </div>
                </div>
                <div v-if="event.accessibility?.info" class="flex gap-2 items-start">
                  <span class="text-lg">♿</span>
                  <div>
                    <p class="text-gray-500 text-xs">Accessibility</p>
                    <p class="text-gray-300 text-xs">{{ event.accessibility.info }}</p>
                  </div>
                </div>
              </div>

              <!-- Presales -->
              <div v-if="event.sales?.presales?.length" class="mt-5">
                <p class="text-gray-500 text-xs mb-2">PRESALES</p>
                <div class="space-y-2">
                  <div v-for="ps in event.sales.presales" :key="ps.name"
                    class="p-2.5 bg-dark-600 rounded-lg">
                    <p class="text-white text-xs font-medium">{{ ps.name }}</p>
                    <p class="text-gray-500 text-xs mt-0.5">
                      {{ new Date(ps.startDateTime).toLocaleDateString() }} — {{ new Date(ps.endDateTime).toLocaleDateString() }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- More images -->
        <div v-if="event.images?.length > 1" class="mt-10">
          <h3 class="font-semibold text-white mb-4">Gallery</h3>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            <img v-for="(img, i) in event.images.slice(0,8)" :key="i"
              :src="img.url" :alt="`${event.name} image ${i+1}`"
              class="w-full aspect-video object-cover rounded-xl bg-dark-700" />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEventsStore } from '@/stores/events'
import { useCartStore } from '@/stores/cart'
import { useToastStore } from '@/stores/toast'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const props = defineProps({ id: { type: String, required: true } })
const eventsStore = useEventsStore()
const cartStore = useCartStore()
const toastStore = useToastStore()
const authStore = useAuthStore()
const router = useRouter()
const loadingOffers = ref(false)
const offers = ref([])

const event = computed(() => eventsStore.currentEvent)
const venue = computed(() => event.value?._embedded?.venues?.[0])
const heroImage = computed(() =>
  event.value?.images?.find(img => img.ratio === '16_9' && img.width > 1000)?.url ||
  event.value?.images?.[0]?.url
)

const formattedDate = computed(() => {
  const d = event.value?.dates?.start?.localDate
  if (!d) return null
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
})

const priceRange = computed(() => {
  const pr = event.value?.priceRanges?.[0]
  if (!pr) return null
  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: pr.currency || 'USD', minimumFractionDigits: 0 })
  if (pr.min === pr.max) return fmt.format(pr.min)
  return `${fmt.format(pr.min)} – ${fmt.format(pr.max)}`
})

function formatTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':')
  const d = new Date(); d.setHours(h, m)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

function formatOfferPrice(offer) {
  const pr = offer.priceRanges?.[0]
  if (!pr && offer.price) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(offer.price)
  }
  if (!pr) return 'See pricing'
  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: pr.currency || 'USD', minimumFractionDigits: 0 })
  if (pr.min === pr.max) return fmt.format(pr.min)
  return `${fmt.format(pr.min)}+`
}

function addToCart(offer) {
  if (!authStore.isAuthenticated) {
    router.push({ name: 'Login', query: { redirect: router.currentRoute.value.fullPath } })
    return
  }
  cartStore.addToCart(event.value, offer)
  toastStore.success('Added to cart!')
  cartStore.isOpen = true
}

async function loadOffersData() {
  loadingOffers.value = true
  // Parse offers from Commerce API response or fallback to price ranges
  const offersData = eventsStore.eventOffers
  if (offersData?._embedded?.offers) {
    offers.value = offersData._embedded.offers
  } else if (event.value?.priceRanges?.length) {
    // Synthesize from price ranges when Commerce API unavailable
    offers.value = event.value.priceRanges.map((pr, i) => ({
      id: `pr-${i}`,
      name: `${pr.type?.charAt(0).toUpperCase() + pr.type?.slice(1) || 'Standard'} Ticket`,
      priceRanges: [pr],
    }))
  } else {
    offers.value = []
  }
  loadingOffers.value = false
}

onMounted(async () => {
  await eventsStore.fetchEvent(props.id)
  await loadOffersData()
})
</script>
