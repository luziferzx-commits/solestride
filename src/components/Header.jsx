import { useState } from 'react';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'New Arrivals', href: '#shop' },
  { label: 'About', href: '#about' },
];

export default function Header() {
  const { cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">👟</span>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Sole<span className="text-indigo-600">Stride</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden sm:block">
              {searchOpen ? (
                <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 animate-in">
                  <Search size={16} className="text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search shoes..."
                    className="bg-transparent border-none outline-none ml-2 text-sm w-40"
                    autoFocus
                    onBlur={() => setSearchOpen(false)}
                  />
                </div>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-label="Search"
                >
                  <Search size={20} className="text-gray-600" />
                </button>
              )}
            </div>

            {/* User */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors hidden sm:flex cursor-pointer" aria-label="User account">
              <User size={20} className="text-gray-600" />
            </button>

            {/* Cart */}
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative cursor-pointer" aria-label="Shopping cart">
              <ShoppingBag size={20} className="text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top">
          <div className="px-4 py-4 space-y-1">
            {/* Mobile Search */}
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2.5 mb-3 sm:hidden">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search shoes..."
                className="bg-transparent border-none outline-none ml-2 text-sm flex-1"
              />
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
