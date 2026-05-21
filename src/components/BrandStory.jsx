import { Leaf, Zap, Heart } from 'lucide-react';

const highlights = [
  {
    icon: Leaf,
    title: 'Sustainable Materials',
    desc: 'Made with recycled ocean plastics and organic cotton',
  },
  {
    icon: Zap,
    title: 'Performance Driven',
    desc: 'Engineered soles for all-day comfort and support',
  },
  {
    icon: Heart,
    title: 'Community First',
    desc: '1% of every sale goes to youth sports programs',
  },
];

export default function BrandStory() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl -z-10" />
            <img
              src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=700&h=500&fit=crop"
              alt="Shoe craftsmanship"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
            {/* Floating stat */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-indigo-600 text-white rounded-2xl p-5 shadow-xl">
              <p className="text-3xl font-bold">10+</p>
              <p className="text-sm text-indigo-200">Years of Craft</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-3">
              Our Story
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Designed for the Journey,{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Built to Last
              </span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              At SoleStride, we believe that great shoes are more than just
              footwear — they&apos;re a statement. Born from a passion for
              sustainable design and high-performance engineering, every pair is
              crafted to move with you through life&apos;s every step.
            </p>

            <div className="space-y-5">
              {highlights.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
