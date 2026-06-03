import { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ConfigProvider, theme } from 'antd';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';

// ─── Global Dark Mode Context ────────────────────────────────────────────────
export const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => { },
});
export const useTheme = () => useContext(ThemeContext);

// ─── Design Tokens ────────────────────────────────────────────────────────────
const LIGHT_TOKEN = {
  colorPrimary: '#6366f1',
  colorBgBase: '#f8fafc',
  colorBgContainer: '#ffffff',
  colorBgElevated: '#ffffff',
  colorBorder: '#e2e8f0',
  colorText: '#1e293b',
  colorTextSecondary: '#64748b',
  colorTextTertiary: '#94a3b8',
  colorSuccess: '#10b981',
  colorWarning: '#f59e0b',
  colorError: '#ef4444',
  colorInfo: '#38bdf8',
  borderRadius: 12,
  borderRadiusLG: 16,
  borderRadiusSM: 8,
  fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
  fontSize: 15,
};

const DARK_TOKEN = {
  colorPrimary: '#818cf8',
  colorBgBase: '#0f172a',
  colorBgContainer: '#1e293b',
  colorBgElevated: '#1e293b',
  colorBorder: '#334155',
  colorText: '#f1f5f9',
  colorTextSecondary: '#94a3b8',
  colorTextTertiary: '#64748b',
  colorSuccess: '#10b981',
  colorWarning: '#f59e0b',
  colorError: '#ef4444',
  colorInfo: '#38bdf8',
  borderRadius: 12,
  borderRadiusLG: 16,
  borderRadiusSM: 8,
  fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
  fontSize: 15,
};

const SHARED_COMPONENTS = {
  Button: { primaryShadow: '0 4px 12px rgba(99,102,241,0.35)', borderRadius: 10 },
  Input: { borderRadius: 10, paddingBlock: 10 },
  Select: { borderRadius: 10 },
  Card: { borderRadius: 16 },
  Form: { itemMarginBottom: 20 },
  Steps: { colorPrimary: '#6366f1' },
  Table: { borderColor: '#f1f5f9' },
  Tabs: { inkBarColor: '#6366f1', itemSelectedColor: '#6366f1', itemHoverColor: '#6366f1' },
  Tag: { borderRadius: 6 },
  Rate: { colorFillContent: '#f1f5f9' },
};

function AppLayout({ isDark }) {
  const location = useLocation();
  const hideFooterRoutes = ['/admin', '/admin-dashboard', '/my-orders'];
  const shouldHideFooter = hideFooterRoutes.some(route => location.pathname.startsWith(route));

  return (
    <div
      style={{
        backgroundColor: isDark ? '#0f172a' : '#f8fafc',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'background-color 0.3s ease',
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <div style={{ flex: '1 0 auto', paddingBottom: 60 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/my-orders" element={<MyOrders />} />
        </Routes>
      </div>
      {!shouldHideFooter && <Footer />}
    </div>
  );
}

function App() {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <ConfigProvider
        theme={{
          algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: isDark ? DARK_TOKEN : LIGHT_TOKEN,
          components: {
            ...SHARED_COMPONENTS,
            Table: {
              headerBg: isDark ? '#0f172a' : '#f8fafc',
              headerColor: isDark ? '#94a3b8' : '#64748b',
              borderColor: isDark ? '#1e293b' : '#f1f5f9',
              rowHoverBg: isDark ? 'rgba(99,102,241,0.07)' : '#fafbff',
            },
          },
        }}
      >
        <Router>
          <Navbar />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            theme={isDark ? 'dark' : 'colored'}
            style={{ top: 72 }}
          />

          <AppLayout isDark={isDark} />
        </Router>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

export default App;