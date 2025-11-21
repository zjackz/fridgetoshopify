const SupportPage = () => (
  <div className="bg-cream py-16">
    <div className="max-w-3xl mx-auto px-6 space-y-6">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-rose-gold font-bold">Support</p>
        <h1 className="text-4xl serif text-slate mb-4">We&apos;re here to help</h1>
        <p className="text-gray-600">
          Warranty claims, logistics issues, or press contacts all route through this page so the future ops team has a single place to update copy.
        </p>
      </div>
      <div className="rounded-3xl border border-pink-100 bg-white p-6 space-y-4">
        <h2 className="text-2xl serif text-slate">Track an order</h2>
        <input placeholder="Enter your order number" className="w-full border border-gray-200 rounded-2xl px-4 py-3" />
        <button className="btn-primary text-white rounded-full px-6 py-3 text-sm font-semibold">Track</button>
      </div>
      <div className="rounded-3xl border border-pink-100 bg-white p-6 space-y-2">
        <h2 className="text-2xl serif text-slate">Need to talk?</h2>
        <p className="text-gray-600 text-sm">Concierge team replies in under 24h.</p>
        <p className="text-sm text-rose-gold font-semibold">support@enventor.com</p>
      </div>
    </div>
  </div>
);

export default SupportPage;
