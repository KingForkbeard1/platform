export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <div className="h-full w-full bg-gradient-to-b from-amber-50 to-white"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-28 relative z-10 flex flex-col items-start gap-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900">
          Show the world <span className="text-amber-500">what you do</span>
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Buy, sell, or promote your hustle. Your work deserves the spotlight — simple, fast and beautiful.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <a href="#services" className="inline-block px-6 py-3 rounded-md bg-amber-500 text-white font-medium shadow">Explore Services</a>
          <a href="#signup" className="px-4 py-2 rounded-md border border-slate-200 text-slate-700">Get Started</a>
        </div>

        {/* Illustration / image on the right for larger screens */}
      </div>

      {/* Decorative image on the right */}
      <div className="hidden lg:block absolute right-0 top-16 bottom-16 w-1/3">
        <div className="h-full w-full rounded-l-3xl overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80" alt="hero" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}