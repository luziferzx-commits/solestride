import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import ProductCatalog from './components/ProductCatalog';
import BrandStory from './components/BrandStory';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <ValueProps />
          <ProductCatalog />
          <BrandStory />
          <Newsletter />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
