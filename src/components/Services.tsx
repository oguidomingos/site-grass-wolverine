import { Shovel, TreePine, Snowflake, Fence, Leaf, Hammer } from 'lucide-react';

const services = [
  {
    icon: Leaf,
    title: 'Lawn Care',
    description: 'Professional mowing, edging, fertilizing and weed control for multi-acre residential and commercial properties. Consistent results all season long.',
    features: ['Multi-acre mowing', 'Edging & trimming', 'Fertilizing programs', 'Weed control'],
  },
  {
    icon: Shovel,
    title: 'Landscape Design',
    description: 'Custom landscape design, planting, seasonal color rotations and premium mulching to transform your outdoor space into a showpiece.',
    features: ['Custom design', 'Plant installation', 'Seasonal color', 'Mulch & beds'],
  },
  {
    icon: Fence,
    title: 'Hardscaping',
    description: 'Durable, beautiful hardscape installations including patios, retaining walls, walkways and fire pits built to last.',
    features: ['Patios & pavers', 'Retaining walls', 'Walkways', 'Fire pits'],
  },
  {
    icon: TreePine,
    title: 'Tree Service',
    description: 'Expert tree trimming, safe removal, stump grinding and health assessments to keep your property beautiful and hazard-free.',
    features: ['Trimming & pruning', 'Tree removal', 'Stump grinding', 'Health assessment'],
  },
  {
    icon: Snowflake,
    title: 'Snow Plowing',
    description: 'Reliable commercial and residential snow removal, salting and ice management throughout the St. Louis winter season.',
    features: ['Snow plowing', 'Salting & de-icing', 'Ice management', 'Seasonal contracts'],
  },
  {
    icon: Hammer,
    title: 'Property Maintenance',
    description: 'Comprehensive seasonal cleanups, brush clearing and large lot management to keep your property in peak condition year-round.',
    features: ['Seasonal cleanup', 'Brush clearing', 'Lot management', 'Debris removal'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-earth-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-lime-500 font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Full-Service Lawn & Landscape Solutions
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            From spring mowing to winter plowing, Grass Wolverine LLC delivers premium outdoor services for St. Louis properties of every size.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="animate-fade-in-up group bg-earth-900 border border-earth-800 rounded-2xl p-6 sm:p-8 hover:border-lime-600/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-lime-600/5"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-earth-800 group-hover:bg-lime-600/20 rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <Icon className="w-6 h-6 text-lime-500" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 bg-lime-500 rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
