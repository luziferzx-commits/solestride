import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const badgeColors = {
  'Best Seller': 'bg-amber-500',
  New: 'bg-green-500',
  Sale: 'bg-red-500',
  Trending: 'bg-indigo-500',
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 ${badgeColors[product.badge] || 'bg-gray-800'} text-white text-xs font-bold px-3 py-1 rounded-full`}
          >
            {product.badge}
          </span>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Quick add button on hover */}
        <button
          onClick={addToCart}
          className="absolute bottom-3 right-3 bg-white hover:bg-indigo-600 hover:text-white text-gray-800 p-3 rounded-full shadow-lg translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={18} />
        </button>
      </div>

      {/* Info */}
      <div className="p-5">
        <p className="text-xs font-medium text-indigo-600 uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={
                i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-200'
              }
              fill="currentColor"
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={addToCart}
            className="text-sm font-semibold text-indigo-600 hover:text-white hover:bg-indigo-600 border border-indigo-200 hover:border-indigo-600 px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
