import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-earth-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-earth-950 border border-earth-800 rounded-3xl overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle, #84cc16 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="relative p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-lime-500 font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Ready to Transform Your{' '}
                <span className="text-lime-400">Property?</span>
              </h2>
              <p className="mt-5 text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto">
                Call Jason Riley today for a free estimate. Whether it's lawn care, landscaping, hardscaping, tree work, or snow plowing — Grass Wolverine has you covered year-round.
              </p>

              {/* Contact methods */}
              <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
                <a
                  href="tel:+13145681711"
                  className="flex items-center justify-center gap-3 bg-lime-600 hover:bg-lime-500 text-white font-bold text-lg px-6 py-4 rounded-xl shadow-lg shadow-lime-600/25 hover:shadow-lime-500/30 transition-all hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5" />
                  (314) 568-1711
                </a>
                <a
                  href="mailto:info@grasswolverine.com"
                  className="flex items-center justify-center gap-3 border border-earth-700 hover:border-lime-600 text-slate-300 hover:text-white font-medium text-lg px-6 py-4 rounded-xl transition-all hover:-translate-y-0.5"
                >
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
              </div>

              {/* Info badges */}
              <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-lime-500" />
                  St. Louis, MO
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-lime-500" />
                  Year-Round Service
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-lime-500" />
                  Free Estimates
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
