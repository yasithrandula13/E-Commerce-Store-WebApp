import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // 🔄 සයිට් එක Refresh කරද්දී Local Storage එකේ ඉන්න යූසර්ව ඔටෝම ස්ටේට් එකට ලබාගැනීම
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 🛒 Cart State එක (Refresh කරද්දී නැති නොවෙන්න Local Storage එකටම සෙට් කර ඇත)
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // 🔑 1. LOGIN FUNCTION (මුළු User Data එකම Local Storage දමයි - isAdmin ද ඇතුළුව)
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // 👋 2. LOGOUT FUNCTION (සම්පූර්ණයෙන්ම සෙෂන් එක ක්ලියර් කරයි)
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // 🛒 3. CART MANAGEMENT FUNCTIONS
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item._id === product._id);
      if (exist) {
        return prevCart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === productId ? { ...item, quantity: quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('cart');
  };

  const [searchQuery, setSearchQuery] = useState('');

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};