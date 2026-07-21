import { useEffect, useMemo, useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import { categories, products } from "./data/products";
import { initTelegram } from "./lib/telegram";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CategoryFilter from "./components/CategoryFilter";
import BentoGrid from "./components/BentoGrid";
import ProductQuickView from "./components/ProductQuickView";
import CartDrawer from "./components/CartDrawer";
import CheckoutBar from "./components/CheckoutBar";
import Toast from "./components/Toast";
import OrderConfirmed from "./components/OrderConfirmed";

function StoreScreen() {
  const { count, subtotal, addItem, clearCart, toast, dismissToast, notifyOrderPlaced } = useCart();

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [order, setOrder] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === "Все"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const handleQuickAdd = (product) => addItem(product, product.sizes[0], 1);

  const handleQuickViewAdd = (product, size) => {
    addItem(product, size, 1);
    setQuickViewProduct(null);
  };

  const handleCheckout = () => {
    if (subtotal === 0) return;
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    setOrder({ number: orderNumber, total: subtotal });
    notifyOrderPlaced();
    setCartOpen(false);
  };

  const handleContinueShopping = () => {
    clearCart();
    setOrder(null);
  };

  return (
    <div className="min-h-full pb-28">
      <Header cartCount={count} onCartClick={() => setCartOpen(true)} />
      <Toast message={toast} onDismiss={dismissToast} />

      <main>
        <Hero />
        <CategoryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
        <BentoGrid products={filtered} onOpen={setQuickViewProduct} onQuickAdd={handleQuickAdd} />
      </main>

      <CheckoutBar
        count={count}
        subtotal={subtotal}
        onOpenCart={() => setCartOpen(true)}
        onCheckout={handleCheckout}
      />

      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAdd={handleQuickViewAdd}
      />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} />

      <OrderConfirmed
        open={Boolean(order)}
        orderNumber={order?.number}
        total={order?.total ?? 0}
        onContinue={handleContinueShopping}
      />
    </div>
  );
}

export default function App() {
  useEffect(() => {
    initTelegram();
  }, []);

  return (
    <CartProvider>
      <StoreScreen />
    </CartProvider>
  );
}
