import React from 'react';
import { AuthModal } from './components/AuthModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastContainer } from './components/ToastContainer';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';
import { ArticleDetailPage, BlogPage } from './pages/BlogPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SalePage } from './pages/SalePage';
import { ShowcasePage } from './pages/ShowcasePage';
import { ShopPage } from './pages/ShopPage';

const RouterView: React.FC = () => {
  const { route } = useStore();
  const path = route.path;

  const renderPage = () => {
    if (path === '/' || path === '/home') return <HomePage />;
    if (path === '/shop') return <ShopPage />;
    if (path.startsWith('/product/')) {
      const slug = path.replace('/product/', '').split('/')[0];
      return <ProductDetailPage slug={slug} />;
    }
    if (path === '/sale') return <SalePage />;
    if (path === '/blog') return <BlogPage />;
    if (path.startsWith('/blog/')) {
      const slug = path.replace('/blog/', '').split('/')[0];
      return <ArticleDetailPage slug={slug} />;
    }
    if (path === '/showcase') return <ShowcasePage />;
    if (path === '/cart') return <CartPage />;
    if (path === '/checkout') return <CheckoutPage />;
    if (path === '/login') return <AuthPage mode="login" />;
    if (path === '/signup') return <AuthPage mode="signup" />;
    if (path === '/about') return <AboutPage />;
    if (path === '/contact') return <ContactPage />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F5F5F7]">
      <Navbar />
      <main
        key={path}
        className="flex-1 animate-[fadeIn_240ms_cubic-bezier(0.16,1,0.3,1)]"
      >
        {renderPage()}
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <AuthModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <RouterView />
    </StoreProvider>
  );
}
