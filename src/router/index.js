import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/events',
    name: 'Events',
    component: () => import('@/views/EventsView.vue'),
  },
  {
    path: '/events/:id',
    name: 'EventDetail',
    component: () => import('@/views/EventDetailView.vue'),
    props: true,
  },
  {
    path: '/venues',
    name: 'Venues',
    component: () => import('@/views/VenuesView.vue'),
  },
  {
    path: '/attractions',
    name: 'Attractions',
    component: () => import('@/views/AttractionsView.vue'),
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('@/views/CheckoutView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/orders',
    name: 'Orders',
    component: () => import('@/views/OrdersView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/Pages/AboutView.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/Pages/ContactView.vue'),
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('@/views/Pages/PrivacyView.vue'),
  },
  {
    path: '/purchase-policy',
    name: 'purchase-policy',
    component: () => import('@/views/Pages/PurchasePolicyView.vue'),
  },
  {
    path: '/careers',
    name: 'careers',
    component: () => import('@/views/Pages/CareersView.vue'),
  },
  {
    path: '/terms',
    name: 'terms',
    component: () => import('@/views/Pages/TermsView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'Login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && auth.isAuthenticated) {
    return { name: 'Home' }
  }
})

export default router
