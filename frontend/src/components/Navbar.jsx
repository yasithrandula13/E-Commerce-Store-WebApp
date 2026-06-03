import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ThemeContext } from '../App';
import { toast } from 'react-toastify';
import {
  Badge,
  Avatar,
  Button,
  Dropdown,
  Space,
  Switch,
  Typography,
  Tooltip,
  Layout,
  Input,
} from 'antd';
import {
  ShoppingCartOutlined,
  UserOutlined,
  CrownOutlined,
  LogoutOutlined,
  OrderedListOutlined,
  LoginOutlined,
  HomeOutlined,
  SunOutlined,
  MoonOutlined,
  SearchOutlined,
} from '@ant-design/icons';

const { Text } = Typography;
const { Header } = Layout;
const { Search } = Input;

function Navbar() {
  const { user, logout, cart, searchQuery, setSearchQuery } = useContext(AppContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Count total quantity across all cart items
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully! 👋');
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'my-orders',
      label: 'My Orders',
      icon: <OrderedListOutlined />,
      onClick: () => navigate('/my-orders'),
    },
    ...(user?.isAdmin
      ? [{
          key: 'admin',
          label: 'Admin Panel',
          icon: <CrownOutlined style={{ color: '#f59e0b' }} />,
          onClick: () => navigate('/admin'),
        }]
      : []),
    { type: 'divider' },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        backgroundColor: isDark
          ? 'rgba(15, 23, 42, 0.95)'
          : 'rgba(255, 255, 255, 0.92)',
        borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e2e8f0',
        boxShadow: '0 2px 20px rgba(0,0,0,0.03)',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        padding: '0 5%',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
        lineHeight: '64px',
      }}
    >
      <style>{`
        @media (max-width: 767px) {
          .nav-search-container { display: none !important; }
        }
      `}</style>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        {/* ── Brand Logo ──────────────────────────────────────────────── */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #6366f1, #818cf8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              fontWeight: 900,
              color: '#fff',
              boxShadow: '0 4px 12px rgba(99,102,241,0.5)',
            }}
          >
            L
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: isDark ? '#fff' : '#0f172a',
              letterSpacing: '-0.5px',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            LUXE<span style={{ color: '#6366f1' }}>STORE</span>
          </span>
        </Link>

        {/* ── Global Search Input ───────────────────────────────────── */}
        <div style={{ flex: 1, maxWidth: 360, margin: '0 24px' }} className="nav-search-container">
          <Search
            placeholder="Search LuxeStore products..."
            allowClear
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onSearch={val => {
              setSearchQuery(val);
              navigate('/');
            }}
            style={{ width: '100%', verticalAlign: 'middle' }}
            size="middle"
          />
        </div>

        {/* ── Right Nav Actions ───────────────────────────────────────── */}
        <Space size={6} align="center">

          {/* Home */}
          <Button
            type="text"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            style={{ color: isDark ? '#cbd5e1' : '#475569', fontWeight: 500, fontSize: 14 }}
          >
            Home
          </Button>

          {/* Cart Badge */}
          <Badge
            count={cartCount}
            size="small"
            style={{ backgroundColor: '#6366f1', fontWeight: 700 }}
          >
            <Button
              type="text"
              icon={<ShoppingCartOutlined style={{ fontSize: 20 }} />}
              onClick={() => navigate('/cart')}
              style={{ color: isDark ? '#cbd5e1' : '#475569', fontWeight: 500, fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}
            >
              Cart
            </Button>
          </Badge>

          {/* ── Dark / Light Mode Toggle ─────────────────────────────── */}
          <Tooltip title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px', borderRadius: 8, border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0', height: 28 }}>
              <SunOutlined style={{ color: isDark ? '#64748b' : '#f59e0b', fontSize: 13, transition: 'color 0.3s' }} />
              <Switch
                checked={isDark}
                onChange={toggleTheme}
                size="small"
                style={{
                  backgroundColor: isDark ? '#6366f1' : '#cbd5e1',
                  minWidth: 32,
                }}
              />
              <MoonOutlined style={{ color: isDark ? '#818cf8' : '#64748b', fontSize: 13, transition: 'color 0.3s' }} />
            </div>
          </Tooltip>

          {/* Admin Dashboard dynamic CTA button */}
          {user?.isAdmin && (
            <Button
              type="dashed"
              icon={<CrownOutlined style={{ color: '#faad14' }} />}
              onClick={() => navigate('/admin')}
              style={{
                borderColor: '#faad14',
                color: '#faad14',
                fontWeight: 700,
                borderRadius: 10,
                background: isDark ? 'rgba(250,173,20,0.08)' : 'rgba(250,173,20,0.04)',
                height: 36,
              }}
            >
              Admin Dashboard
            </Button>
          )}

          {/* Auth section */}
          {user ? (
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              trigger={['click']}
              overlayStyle={{ minWidth: 180, borderRadius: 12 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'pointer',
                  padding: '6px 12px',
                  borderRadius: 10,
                  border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e2e8f0',
                  transition: 'background 0.2s',
                  height: 38,
                }}
                onMouseEnter={e => (e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <Avatar
                  size={28}
                  style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', fontSize: 12, fontWeight: 700, flexShrink: 0 }}
                  icon={<UserOutlined />}
                >
                  {user.name?.charAt(0)?.toUpperCase()}
                </Avatar>
                <div style={{ lineHeight: 1.2, display: 'flex', flexDirection: 'column' }}>
                  <Text style={{ color: isDark ? '#f1f5f9' : '#0f172a', fontSize: 13, fontWeight: 600, display: 'block' }}>
                    {user.name?.split(' ')[0]}
                  </Text>
                  {user.isAdmin && (
                    <Text style={{ color: '#f59e0b', fontSize: 10, fontWeight: 700, display: 'block', marginTop: -2 }}>
                      <CrownOutlined style={{ marginRight: 2 }} />
                      Admin
                    </Text>
                  )}
                </div>
              </div>
            </Dropdown>
          ) : (
            <Button
              type="primary"
              icon={<LoginOutlined />}
              onClick={() => navigate('/login')}
              style={{
                background: 'linear-gradient(135deg,#6366f1,#818cf8)',
                border: 'none',
                fontWeight: 600,
                borderRadius: 10,
                boxShadow: '0 4px 12px rgba(99,102,241,0.4)',
                height: 36,
              }}
            >
              Login
            </Button>
          )}
        </Space>
      </div>
    </Header>
  );
}

export default Navbar;