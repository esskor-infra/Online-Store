import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, CartDrawer } from './components/ui';
import { Home, Products, ProductDetail } from './pages';

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-dark-bg text-white">
        <Navbar />
        <CartDrawer />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
