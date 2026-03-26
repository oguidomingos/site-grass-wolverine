import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Mark T.',
    location: 'Chesterfield, MO',
    text: "Jason and the Grass Wolverine crew handle our 5-acre property like clockwork. The lawn has never looked better — lush, even, and perfectly edged every single time. Highly recommended for large lots.",
    rating: 5,
  },
  {
    name: 'Sarah K.',
    location: 'Ballwin, MO',
    text: "We hired Grass Wolverine for a complete landscape redesign and a patio installation. Jason's vision was incredible and the craftsmanship on the hardscaping was flawless. Our backyard is now our favorite room.",
    rating: 5,
  },
  {
    name: 'David & Linda R.',
    location: 'Wildwood, MO',
    text: "Reliable snow plowing is hard to find in St. Louis — until we found Grass Wolverine. Jason had our long driveway and parking area cleared before sunrise every time. Worth every penny.",
    rating: 5,
  },
  {
    name: 'Angela M.',
    location: 'Creve Coeur, MO',
    text: "Had several massive oaks that needed professional trimming and one removal. Jason's crew was careful, efficient, and left the property spotless. Great communication from start to finish.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-earth-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-lime-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            What St. Louis Says
          </h2>
          <p className="mt-4 text-slate-400 text-lg">
            Trusted by homeowners across the greater St. Louis area.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, idx) => (
            <div
              key={review.name}
              className="animate-fade-in-up bg-earth-900 border border-earth-800 rounded-2xl p-6 sm:p-8 hover:border-lime-600/30 transition-all"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-lime-400 text-lime-400" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-slate-300 leading-relaxed mb-5 italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-lime-600/20 border border-lime-600/30 rounded-full flex items-center justify-center">
                  <span className="text-lime-400 font-bold text-sm">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{review.name}</div>
                  <div className="text-slate-400 text-xs">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
