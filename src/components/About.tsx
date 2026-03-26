import { User, MapPin, Wrench, CalendarDays, BadgeCheck } from 'lucide-react';

const highlights = [
  { icon: User, text: 'Owner-operated business — Jason is on every job' },
  { icon: MapPin, text: 'Specializes in large multi-acre properties' },
  { icon: Wrench, text: 'Full-service: lawn care through snow removal' },
  { icon: CalendarDays, text: 'Year-round availability, rain or shine' },
  { icon: BadgeCheck, text: 'Free estimates for all services' },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-earth-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — Image placeholder / info card */}
          <div className="animate-fade-in-up">
            <div className="relative bg-earth-950 border border-earth-800 rounded-2xl overflow-hidden">
              {/* Decorative top */}
              <div className="h-48 sm:h-64 bg-gradient-to-br from-lime-600/30 via-earth-800 to-earth-950 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-lime-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Jason Riley</h3>
                  <p className="text-lime-400 font-medium mt-1">Owner & Operator</p>
                </div>
              </div>
              {/* Stats bar */}
              <div className="grid grid-cols-3 divide-x divide-earth-800 border-t border-earth-800">
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-lime-400">6</div>
                  <div className="text-xs text-slate-400 mt-1">Services</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-lime-400">STL</div>
                  <div className="text-xs text-slate-400 mt-1">Based</div>
                </div>
                <div className="p-4 text-center">
                  <div className="text-2xl font-bold text-lime-400">365</div>
                  <div className="text-xs text-slate-400 mt-1">Days/Year</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column — Text */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <span className="text-lime-500 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Owner-Operated Quality in{' '}
              <span className="text-lime-400">St. Louis</span>
            </h2>
            <p className="mt-5 text-slate-300 text-lg leading-relaxed">
              Grass Wolverine LLC is a full-service lawn, landscape, hardscape, tree service and snow plowing company based in St. Louis, Missouri. Owner Jason Riley brings hands-on expertise to every project, ensuring the quality and attention to detail that only an owner-operated business can deliver.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed">
              We specialize in large multi-acre properties where precision and efficiency matter most. Whether you need weekly lawn maintenance, a complete landscape overhaul, or dependable snow removal through the harshest Missouri winters, Grass Wolverine has you covered.
            </p>

            {/* Highlights */}
            <ul className="mt-8 space-y-4">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-lime-600/15 border border-lime-600/25 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-lime-500" />
                  </div>
                  <span className="text-slate-300">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
