import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, User, Order, CartItem, Address, PackSize, OrderStatus } from '../types';
import { INITIAL_PRODUCTS, INITIAL_USERS, INITIAL_ORDERS } from '../data/initialData';

export type ViewType = 
  | 'home' 
  | 'catalog' 
  | 'product-detail' 
  | 'about' 
  | 'contact' 
  | 'checkout' 
  | 'order-confirmation' 
  | 'my-account' 
  | 'my-orders' 
  | 'customer-login' 
  | 'admin-login' 
  | 'admin-dashboard';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error' | 'warning';
}

interface DatabaseContextType {
  // Navigation & UI
  currentView: ViewType;
  viewParams: Record<string, any>;
  navigateTo: (view: ViewType, params?: Record<string, any>) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'error' | 'warning') => void;
  removeToast: (id: string) => void;

  // Products
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductStock: (id: string) => void;
  getProductById: (id: string) => Product | undefined;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: PackSize, quantity?: number) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  shippingFee: number;
  cartTotal: number;
  cartCount: number;

  // Auth
  currentUser: User | null;
  loginAsCustomer: (email: string) => boolean;
  loginAsAdmin: (email: string) => boolean;
  quickDemoCustomerLogin: () => void;
  quickDemoAdminLogin: () => void;
  registerCustomer: (name: string, email: string, phone: string) => User;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (address: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  verifyEmail: () => void;

  // Orders
  orders: Order[];
  currentOrder: Order | null;
  createOrder: (orderData: {
    items: CartItem[];
    shippingAddress: Address;
    paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking';
    notes?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  userOrders: Order[];
  
  // Reset demo data
  resetAllDemoData: () => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'oak_tree_oil_products_v1',
  USERS: 'oak_tree_oil_users_v1',
  ORDERS: 'oak_tree_oil_orders_v1',
  CURRENT_USER: 'oak_tree_oil_current_user_v1',
  CART: 'oak_tree_oil_cart_v1',
  COUPON: 'oak_tree_oil_coupon_v1',
};

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & View
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [viewParams, setViewParams] = useState<Record<string, any>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Show Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigateTo = (view: ViewType, params: Record<string, any> = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_PRODUCTS;
  });

  // Users
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_USERS;
  });

  // Current User
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    // Default to the logged-in demo customer for great client demo feel
    return INITIAL_USERS[0];
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_ORDERS;
  });

  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    // Pre-populate with 1 popular item so cart isn't cold
    return [
      {
        id: 'oak-groundnut-01_1L',
        productId: 'oak-groundnut-01',
        product: INITIAL_PRODUCTS[0],
        size: '1L',
        quantity: 1,
        unitPrice: 395
      }
    ];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEYS.COUPON) || null;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem(STORAGE_KEYS.COUPON, appliedCoupon);
    } else {
      localStorage.removeItem(STORAGE_KEYS.COUPON);
    }
  }, [appliedCoupon]);

  // Product Actions
  const addProduct = (newProdData: Omit<Product, 'id'>): Product => {
    const newProduct: Product = {
      ...newProdData,
      id: `oak-prod-${Date.now()}`
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Product "${newProduct.name}" added successfully!`, 'success');
    return newProduct;
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    showToast('Product updated successfully!', 'success');
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Product "${target?.name || 'Item'}" deleted.`, 'info');
  };

  const toggleProductStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const newStatus = !p.inStock;
          showToast(`Marked "${p.name}" as ${newStatus ? 'In Stock' : 'Out of Stock'}`, 'info');
          return { ...p, inStock: newStatus };
        }
        return p;
      })
    );
  };

  const getProductById = (id: string) => {
    return products.find((p) => p.id === id);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const cartDiscount = appliedCoupon === 'PURE10' ? Math.round(cartSubtotal * 0.1) : 0;
  // Free delivery above ₹499, otherwise ₹60
  const shippingFee = cartSubtotal >= 499 || cartSubtotal === 0 ? 0 : 60;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + shippingFee);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, size: PackSize, quantity: number = 1) => {
    const packOption = product.sizes.find((s) => s.size === size) || product.sizes[0];
    const cartItemId = `${product.id}_${size}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id,
          product,
          size,
          quantity,
          unitPrice: packOption.price
        }
      ];
    });

    showToast(`Added ${quantity}x ${product.name} (${size}) to cart!`, 'success');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'PURE10') {
      setAppliedCoupon('PURE10');
      showToast('Coupon "PURE10" applied! 10% discount added.', 'success');
      return true;
    }
    showToast('Invalid coupon code. Try PURE10', 'error');
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  // Auth Operations
  const loginAsCustomer = (email: string) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.role === 'customer');
    if (user) {
      setCurrentUser(user);
      showToast(`Welcome back, ${user.name}!`, 'success');
      return true;
    }
    showToast('Customer account not found. Try demo login or register.', 'error');
    return false;
  };

  const loginAsAdmin = (email: string) => {
    const admin = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.role === 'admin');
    if (admin) {
      setCurrentUser(admin);
      showToast(`Logged in as Administrator (${admin.name})`, 'success');
      return true;
    }
    showToast('Unauthorized. Invalid admin credentials.', 'error');
    return false;
  };

  const quickDemoCustomerLogin = () => {
    const demo = users.find((u) => u.role === 'customer') || INITIAL_USERS[0];
    setCurrentUser(demo);
    showToast(`Signed in as demo customer: ${demo.name}`, 'success');
  };

  const quickDemoAdminLogin = () => {
    const admin = users.find((u) => u.role === 'admin') || INITIAL_USERS[2];
    setCurrentUser(admin);
    showToast(`Signed in as Store Admin: ${admin.name}`, 'success');
    navigateTo('admin-dashboard');
  };

  const registerCustomer = (name: string, email: string, phone: string): User => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      role: 'customer',
      isVerified: true,
      joinedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      addresses: []
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(`Account created! Welcome to OAK TREE Oil, ${name}.`, 'success');
    return newUser;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('You have been signed out.', 'info');
    navigateTo('home');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    showToast('Profile information updated.', 'success');
  };

  const addAddress = (addrData: Omit<Address, 'id'>) => {
    if (!currentUser) return;
    const newAddress: Address = {
      ...addrData,
      id: `addr-${Date.now()}`,
      isDefault: currentUser.addresses.length === 0 ? true : addrData.isDefault
    };

    let updatedAddresses = [...currentUser.addresses];
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map((a) => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(newAddress);

    const updatedUser = { ...currentUser, addresses: updatedAddresses };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Address added to your address book.', 'success');
  };

  const updateAddress = (address: Address) => {
    if (!currentUser) return;
    let updated = currentUser.addresses.map((a) => (a.id === address.id ? address : a));
    if (address.isDefault) {
      updated = updated.map((a) => (a.id === address.id ? { ...a, isDefault: true } : { ...a, isDefault: false }));
    }
    const updatedUser = { ...currentUser, addresses: updated };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Address updated.', 'success');
  };

  const deleteAddress = (id: string) => {
    if (!currentUser) return;
    const updated = currentUser.addresses.filter((a) => a.id !== id);
    const updatedUser = { ...currentUser, addresses: updated };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Address removed.', 'info');
  };

  const setDefaultAddress = (id: string) => {
    if (!currentUser) return;
    const updated = currentUser.addresses.map((a) => ({
      ...a,
      isDefault: a.id === id
    }));
    const updatedUser = { ...currentUser, addresses: updated };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Default shipping address updated.', 'success');
  };

  const verifyEmail = () => {
    if (!currentUser) return;
    const updated = { ...currentUser, isVerified: true };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    showToast('Email verified successfully!', 'success');
  };

  // Orders
  const createOrder = (orderData: {
    items: CartItem[];
    shippingAddress: Address;
    paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking';
    notes?: string;
  }): Order => {
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const orderId = `OAK-${randomSuffix}`;

    const newOrder: Order = {
      id: orderId,
      customerId: currentUser ? currentUser.id : 'guest',
      customerName: orderData.shippingAddress.fullName,
      customerEmail: currentUser ? currentUser.email : 'guest@oaktreeoil.com',
      customerPhone: orderData.shippingAddress.phone,
      items: orderData.items.map((i) => ({
        productId: i.productId,
        name: i.product.name,
        size: i.size,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        image: i.product.image
      })),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      couponCode: appliedCoupon || undefined,
      shippingFee,
      total: cartTotal,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentMethod === 'cod' ? 'Pending' : 'Paid',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingNumber: `EXP-OAK-${Math.floor(100000 + Math.random() * 900000)}`,
      notes: orderData.notes
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    clearCart();
    setAppliedCoupon(null);
    showToast(`Order #${orderId} placed successfully!`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order #${orderId} status changed to ${status}`, 'success');
  };

  const userOrders = currentUser
    ? orders.filter((o) => o.customerId === currentUser.id || o.customerEmail === currentUser.email)
    : [];

  const resetAllDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setUsers(INITIAL_USERS);
    setOrders(INITIAL_ORDERS);
    setCurrentUser(INITIAL_USERS[0]);
    localStorage.clear();
    showToast('All demo data has been reset to defaults.', 'info');
  };

  return (
    <DatabaseContext.Provider
      value={{
        currentView,
        viewParams,
        navigateTo,
        isCartOpen,
        setIsCartOpen,
        toasts,
        showToast,
        removeToast,
        products,
        selectedProduct,
        setSelectedProduct,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductStock,
        getProductById,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartDiscount,
        shippingFee,
        cartTotal,
        cartCount,
        currentUser,
        loginAsCustomer,
        loginAsAdmin,
        quickDemoCustomerLogin,
        quickDemoAdminLogin,
        registerCustomer,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        verifyEmail,
        orders,
        currentOrder,
        createOrder,
        updateOrderStatus,
        userOrders,
        resetAllDemoData
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};
