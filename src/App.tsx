import React from 'react';
import { DatabaseProvider, useDatabase } from './context/DatabaseContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { CartDrawer } from './components/cart/CartDrawer';

// Views
import { HomeView } from './views/HomeView';
import { CatalogView } from './views/CatalogView';
import { ProductDetailView } from './views/ProductDetailView';
import { CheckoutView } from './views/CheckoutView';
import { OrderConfirmationView } from './views/OrderConfirmationView';
import { CustomerAuthView } from './views/CustomerAuthView';
import { MyAccountView } from './views/MyAccountView';
import { MyOrdersView } from './views/MyOrdersView';
import { AdminAuthView } from './views/AdminAuthView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';

const MainLayout: React.FC = () => {
  const { currentView } = useDatabase();

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'catalog':
        return <CatalogView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order-confirmation':
        return <OrderConfirmationView />;
      case 'customer-login':
        return <CustomerAuthView />;
      case 'my-account':
        return <MyAccountView />;
      case 'my-orders':
        return <MyOrdersView />;
      case 'admin-login':
        return <AdminAuthView />;
      case 'admin-dashboard':
        return <AdminDashboardView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView />;
    }
  };

  const isAdminDashboard = currentView === 'admin-dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-slate-800 font-sans selection:bg-amber-200 selection:text-forest-900">
      {/* Navigation (hidden on admin dashboard for clean dedicated enterprise panel) */}
      {!isAdminDashboard && <Navbar />}

      {/* Main View Container */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Persistent Global Modals & Drawers */}
      <CartDrawer />
      <ToastContainer />

      {/* Footer */}
      {!isAdminDashboard && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <DatabaseProvider>
      <MainLayout />
    </DatabaseProvider>
  );
}
