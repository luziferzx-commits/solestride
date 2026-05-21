import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react';

const props = [
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'Free delivery on all orders over $50',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: ShieldCheck,
    title: '100% Original',
    desc: 'Authentic products guaranteed always',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: RotateCcw,
    title: '30-Day Returns',
    desc: 'Easy hassle-free return policy',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated customer service team',
    color: 'bg-purple-100 text-purple-600',
  },
];

export default function ValueProps() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {props.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-all hover:shadow-md"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <item.icon size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
