<template>
  <div class="py-20 px-4 max-w-4xl mx-auto">
    <div class="mb-10">
      <span class="text-xs uppercase tracking-widest text-brand-500 font-bold">Transactions</span>
      <h1 class="text-3xl font-extrabold text-white mt-1">Purchase Policy</h1>
      <p class="text-sm text-gray-500 mt-1">Last Updated: June 2026</p>
    </div>

    <div class="space-y-8 text-gray-300 text-sm leading-relaxed">
      <blockquote class="border-l-2 border-brand-500 bg-white/5 p-4 rounded-r-xl text-gray-400">
        <strong>Important Checkout Notice:</strong> While ticket availability and layout structures are populated using global API frameworks, your financial checkout and order fulfillment pipeline are handled directly through TicketVault's secure, proprietary internal checkout infrastructure.
      </blockquote>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white">1. Independent Payment Routing</h2>
        <p>
          All cart items, balance allocations, and final credit authorizations are verified using TicketVault's custom RESTful payment endpoints. Your banking metrics are never transmitted directly to or stored by standard public distribution API partners during validation.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white">2. Finality of Sales</h2>
        <p>
          Because tickets are instantly allocated inside our databases upon a successful response from our payment handler, <strong>all sales are final</strong>. Refunds, order cancellations, or event date modifications are subject to our internal audit approvals and the active status of the live event.
        </p>
      </section>

      <section class="space-y-3">
        <h2 class="text-xl font-bold text-white">3. Delivery & Digital Vaulting</h2>
        <p>
          Once your payment confirmation webhook successfully executes, your verified digital tickets will instantly manifest within your TicketVault secure user profile workspace.
        </p>
      </section>
    </div>
  </div>
</template>