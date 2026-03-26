import { Phone, User, MapPin, CalendarDays } from 'lucide-react';

export default function Hero() {
  const badges = [
    { icon: User, text: 'Owner-Operated' },
    { icon: MapPin, text: 'Large Lots Specialist' },
    { icon: CalendarDays, text: 'Year-Round Service' },
  ];

  return (
    <section className="relative bg-earth-950 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #65a30d 1px, transparent 1px), radial-gradient(circle at 75% 75%, #65a30d 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-earth-950/60 via-earth-950/90 to-earth-950" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline chip */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-lime-600/20 border border-lime-600/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-lime-400 text-sm font-medium">Serving Greater St. Louis</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight" style={{ animationDelay: '0.1s' }}>
            St. Louis' Premier{' '}
            <span className="text-lime-400">Lawn & Landscape</span>{' '}
            Experts
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Multi-acre lot specialist providing premium lawn care, landscape design, hardscaping, tree service & snow plowing — owner-operated by Jason Riley.
          </p>

          {/* Badges */}
          <div className="animate-fade-in-up mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.3s' }}>
            {badges.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 bg-earth-900/80 border border-earth-700 rounded-full px-4 py-2"
              >
                <Icon className="w-4 h-4 text-lime-500" />
                <span className="text-white text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="animate-fade-in-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: '0.4s' }}>
            <a
              href="tel:+13145681711"
              className="inline-flex items-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-lime-600/25 hover:shadow-lime-500/30 transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              Call Now — (314) 568-1711
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-earth-600 text-slate-300 hover:text-white hover:border-lime-600 font-medium text-lg px-8 py-4 rounded-xl transition-all"
            >
              View Services
            </a>
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-earth-950 to-transparent" />
    </section>
  );
}
