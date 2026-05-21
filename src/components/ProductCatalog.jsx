import { useState } from 'react';
import products from '../data/products';
import ProductCard from './ProductCard';

const tabs = ['All', 'Running', 'Casual', 'Sneakers'];

export default function ProductCatalog() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) => p.category === active);

  return (
    <section id="shop" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Popular Right Now
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Hand-picked styles loved by thousands of customers worldwide
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
                active === tab
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
