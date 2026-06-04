<template>
  <footer class="relative z-10 bg-dark-950/80 border-t border-white/5 backdrop-blur-md mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">

        <div class="md:col-span-1 space-y-4">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">
              ⚡
            </div>
            <span class="text-xl font-bold tracking-wider text-white">TICKET<span class="text-brand-500">VAULT</span></span>
          </div>
          <p class="text-sm text-gray-400">
            Your premium gateway to live music, massive festivals, global sports events, and local theatrical entertainment.
          </p>
        </div>

        <div>
          <h3 class="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-4">Explore</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/" class="text-sm text-gray-400 hover:text-white transition">Home</RouterLink></li>
            <li><RouterLink to="/events" class="text-sm text-gray-400 hover:text-white transition">Events</RouterLink></li>
            <li><RouterLink to="/attractions" class="text-sm text-gray-400 hover:text-white transition">Artists</RouterLink></li>
            <li><RouterLink to="/venues" class="text-sm text-gray-400 hover:text-white transition">Venues</RouterLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-4">Company</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/about" class="text-sm text-gray-400 hover:text-white transition">About Us</RouterLink></li>
            <li><RouterLink to="/contact" class="text-sm text-gray-400 hover:text-white transition">Contact & Support</RouterLink></li>
            <li><RouterLink to="/careers" class="text-sm text-gray-400 hover:text-white transition">Careers</RouterLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xs font-semibold text-gray-300 uppercase tracking-wider mb-4">Legal</h3>
          <ul class="space-y-2">
            <li><RouterLink to="/privacy" class="text-sm text-gray-400 hover:text-white transition">Privacy Policy</RouterLink></li>
            <li><RouterLink to="/terms" class="text-sm text-gray-400 hover:text-white transition">Terms of Service</RouterLink></li>
            <li><RouterLink to="/purchase-policy" class="text-sm text-gray-400 hover:text-white transition">Purchase Policy</RouterLink></li>
          </ul>
        </div>

      </div>

      <div class="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-gray-500">
          &copy; {{ new Date().getFullYear() }} TicketVault. Powered by Ticketmaster API. All rights reserved.
        </p>
        <div class="flex space-x-6 text-gray-400">
          <a href="#" class="hover:text-white transition"><i class="fab fa-twitter"></i></a>
          <a href="#" class="hover:text-white transition"><i class="fab fa-instagram"></i></a>
          <a href="#" class="hover:text-white transition"><i class="fab fa-facebook"></i></a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Pure functional structural component
</script>