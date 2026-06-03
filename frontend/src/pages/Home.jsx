import { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import {
  Row,
  Col,
  Card,
  Button,
  Input,
  Select,
  Tag,
  Typography,
  Skeleton,
  Empty,
  Tooltip,
  Space,
  Modal,
  Spin,
  Image,
} from 'antd';
import {
  ShoppingCartOutlined,
  EyeOutlined,
  SearchOutlined,
  FireOutlined,
  ThunderboltOutlined,
  FilterOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

// ── Inline keyframe style injected once ──────────────────────────────────────
const HERO_KEYFRAMES = `
  @keyframes heroFadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cardHoverScale {
    from { transform: scale(1); }
    to   { transform: scale(1.03); }
  }
  @keyframes pulseFlashing {
    0% { opacity: 0.6; }
    50% { opacity: 1; transform: scale(1.03); }
    100% { opacity: 0.6; }
  }
  .low-stock-flash {
    animation: pulseFlashing 1.5s infinite ease-in-out;
  }
  .product-card-img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    transition: transform 0.3s ease-in-out;
    display: block;
  }
  .product-card-img:hover {
    transform: scale(1.05);
  }
  .product-card-wrap:hover .ant-card {
    box-shadow: 0 12px 40px rgba(99,102,241,0.15) !important;
    transform: translateY(-4px);
  }
  .product-card-wrap .ant-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
`;

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Lifestyle'];

const CATEGORY_COLORS = {
  Electronics: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  Fashion: { color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
  Lifestyle: { color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
};

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addingId, setAddingId] = useState(null);
  const { addToCart, searchQuery, setSearchQuery } = useContext(AppContext);
  const navigate = useNavigate();
  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });
  const [showRecent, setShowRecent] = useState(false);

  const saveSearchQuery = (query) => {
    if (!query || !query.trim()) return;
    const cleanQuery = query.trim();
    setRecentSearches(prev => {
      const filtered = prev.filter(q => q !== cleanQuery);
      const updated = [cleanQuery, ...filtered].slice(0, 5);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });
  };

  const removeRecentSearch = (e, query) => {
    e.stopPropagation();
    setRecentSearches(prev => {
      const updated = prev.filter(q => q !== query);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(Array.isArray(data) ? data : data.products || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = async (product) => {
    if (product.countInStock === 0) return;
    setAddingId(product._id);
    await new Promise(r => setTimeout(r, 500)); // micro-delay for UX feedback
    addToCart(product);
    toast.success(`${product.name} added to cart! 🛒`);
    setAddingId(null);
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <>
      {/* Inject keyframes once */}
      <style>{HERO_KEYFRAMES}</style>

      {/* ── Hero Banner ──────────────────────────────────────────────────── */}
      <div
        style={{
          background:
            'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,41,59,0.88) 100%), url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: 320,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '60px 5%',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow orbs */}
        <div style={{ position: 'absolute', top: -80, left: '20%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, right: '15%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(129,140,248,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ animation: 'heroFadeUp 0.8s ease both', position: 'relative', zIndex: 1 }}>
          <Tag
            icon={<FireOutlined />}
            style={{
              background: 'rgba(99,102,241,0.2)',
              border: '1px solid rgba(129,140,248,0.4)',
              color: '#a5b4fc',
              borderRadius: 20,
              padding: '4px 14px',
              fontWeight: 700,
              fontSize: 12,
              marginBottom: 16,
              letterSpacing: '0.5px',
            }}
          >
            New Arrivals Just Dropped
          </Tag>
          <Title
            level={1}
            style={{
              color: '#fff',
              fontSize: 'clamp(28px, 5vw, 52px)',
              fontWeight: 800,
              margin: '0 0 14px',
              letterSpacing: '-1px',
              lineHeight: 1.15,
            }}
          >
            Refined Shopping
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg,#818cf8,#38bdf8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Experience
            </span>
          </Title>
          <Text
            style={{
              color: '#94a3b8',
              fontSize: 16,
              display: 'block',
              marginBottom: 28,
              maxWidth: 480,
              margin: '0 auto 28px',
            }}
          >
            Explore curated products crafted for modern life — premium quality, delivered fast.
          </Text>
          <Button
            type="primary"
            size="large"
            icon={<ThunderboltOutlined />}
            onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'linear-gradient(135deg,#6366f1,#818cf8)',
              border: 'none',
              height: 48,
              paddingInline: 32,
              fontWeight: 700,
              fontSize: 15,
              borderRadius: 12,
              boxShadow: '0 8px 24px rgba(99,102,241,0.45)',
            }}
          >
            Shop Now
          </Button>
        </div>
      </div>

      {/* ── Search & Filter Bar ──────────────────────────────────────────── */}
      <div
        style={{
          backgroundColor: 'var(--bar-bg, #fff)',
          padding: '16px 5%',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 1px 0 #f1f5f9',
          position: 'sticky',
          top: 64,
          zIndex: 100,
          background: '#fff',
        }}
      >
        {/* Left: Search Input with Smart Recent Search drop-down */}
        <div style={{ position: 'relative', maxWidth: 340, width: '100%', zIndex: 50 }}>
          <Search
            placeholder="Search products by name…"
            allowClear
            enterButton={<><SearchOutlined /> Search</>}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onSearch={val => {
              setSearchQuery(val);
              saveSearchQuery(val);
            }}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 250)}
            size="large"
          />
          {showRecent && recentSearches.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '105%',
                left: 0,
                right: 0,
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                padding: '12px 14px',
                zIndex: 1000,
              }}
            >
              <div style={{ marginBottom: 8 }}>
                <Text style={{ fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Recent Searches
                </Text>
              </div>
              <Space wrap size={6}>
                {recentSearches.map((query, idx) => (
                  <Tag
                    key={idx}
                    closable
                    onClose={(e) => removeRecentSearch(e, query)}
                    onClick={() => {
                      setSearchQuery(query);
                      saveSearchQuery(query);
                    }}
                    style={{
                      cursor: 'pointer',
                      borderRadius: 6,
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '2px 8px',
                      fontSize: 12,
                      fontWeight: 500,
                      color: '#475569',
                    }}
                  >
                    {query}
                  </Tag>
                ))}
              </Space>
            </div>
          )}
        </div>

        {/* Right: Category Select + Clear */}
        <Space size={10} wrap>
          <Space size={6}>
            <FilterOutlined style={{ color: '#6366f1', fontSize: 15 }} />
            <Text style={{ color: '#64748b', fontWeight: 600, fontSize: 14 }}>Category:</Text>
          </Space>
          <Select
            value={selectedCategory}
            onChange={setSelectedCategory}
            size="large"
            style={{ minWidth: 160, borderRadius: 10 }}
            popupMatchSelectWidth={false}
          >
            {CATEGORIES.map(cat => (
              <Option key={cat} value={cat}>
                {cat === 'All' ? '🏪 All Products' :
                  cat === 'Electronics' ? '⚡ Electronics' :
                    cat === 'Fashion' ? '👗 Fashion' : '✨ ' + cat}
              </Option>
            ))}
          </Select>

          {/* Active filter indicator */}
          {(searchQuery || selectedCategory !== 'All') && (
            <Button
              size="middle"
              icon={<CloseCircleOutlined />}
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              style={{ borderRadius: 9, color: '#ef4444', borderColor: '#fecaca', background: '#fff5f5', fontWeight: 600, fontSize: 13 }}
            >
              Clear Filters
            </Button>
          )}
        </Space>
      </div>

      {/* ── Products Grid ────────────────────────────────────────────────── */}
      <div
        id="products-section"
        style={{ padding: '40px 5%', maxWidth: 1280, margin: '0 auto', width: '100%' }}
      >
        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28 }}>
          <Title level={3} style={{ margin: 0, color: '#1e293b', fontWeight: 800 }}>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
          </Title>
          {!loading && (
            <Text style={{ color: '#94a3b8', fontSize: 14 }}>
              {filteredProducts.length} item{filteredProducts.length !== 1 ? 's' : ''}
            </Text>
          )}
        </div>

        {loading ? (
          // ── Skeleton loading state ──────────────────────────────────────
          <Row gutter={[24, 24]}>
            {Array.from({ length: 8 }).map((_, i) => (
              <Col key={i} xs={24} sm={12} md={8} lg={6}>
                <Card style={{ borderRadius: 16, overflow: 'hidden' }}>
                  <Skeleton.Image active style={{ width: '100%', height: 220, borderRadius: 8 }} />
                  <Skeleton active paragraph={{ rows: 2 }} style={{ marginTop: 16 }} />
                </Card>
              </Col>
            ))}
          </Row>
        ) : filteredProducts.length === 0 ? (
          // ── Empty state ─────────────────────────────────────────────────
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Empty
              description={
                <Text style={{ color: '#64748b', fontSize: 15 }}>
                  No products found{searchQuery ? ` for "${searchQuery}"` : ''}.
                </Text>
              }
            >
              <Button type="primary" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
                Clear Filters
              </Button>
            </Empty>
          </div>
        ) : (
          // ── Product cards ────────────────────────────────────────────────
          <Row gutter={[24, 24]}>
            {filteredProducts.map(product => {
              const outOfStock = product.countInStock === 0;
              const catStyle = CATEGORY_COLORS[product.category] || { color: '#64748b', bg: 'rgba(100,116,139,0.1)' };

              // Deterministic mock variables based on product._id to simulate real sales metrics cleanly
              const idNum = parseInt(product._id.toString().slice(-4), 16) || 0;
              const mockDiscount = (idNum % 15) + 10;
              const mockSold = (idNum % 80) + 15;

              return (
                <Col key={product._id} xs={24} sm={12} md={8} lg={6}>
                  <div className="product-card-wrap">
                    <Card
                      bodyStyle={{ padding: '12px 14px 16px' }}
                      style={{
                        borderRadius: 12,
                        border: '1px solid #f1f5f9',
                        overflow: 'hidden',
                        opacity: outOfStock ? 0.75 : 1,
                      }}
                      cover={
                        <div style={{ position: 'relative', overflow: 'hidden', height: 220, borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
                          <Image
                            className="product-card-img"
                            src={product.image}
                            alt={product.name}
                            preview={false}
                            style={{ height: '220px', width: '100%', objectFit: 'cover' }}
                            wrapperStyle={{ width: '100%', height: '220px', display: 'block', overflow: 'hidden', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                            fallback="https://via.placeholder.com/400x220?text=Image"
                          />
                          {outOfStock && (
                            <div
                              style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'rgba(15,23,42,0.5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Tag
                                color="error"
                                style={{ fontSize: 13, fontWeight: 700, padding: '6px 16px', borderRadius: 20 }}
                              >
                                Out of Stock
                              </Tag>
                            </div>
                          )}
                          {product.countInStock > 0 && product.countInStock < 3 && (
                            <Tag
                              className="low-stock-flash"
                              color="error"
                              style={{
                                position: 'absolute',
                                top: 12,
                                right: 12,
                                fontWeight: 800,
                                fontSize: 11,
                                borderRadius: 6,
                                padding: '2px 8px',
                              }}
                            >
                              ⚠️ Low Stock
                            </Tag>
                          )}
                          <Tag
                            style={{
                              position: 'absolute',
                              top: 12,
                              left: 12,
                              background: catStyle.bg,
                              border: 'none',
                              color: catStyle.color,
                              fontWeight: 700,
                              fontSize: 11,
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              borderRadius: 6,
                              backdropFilter: 'blur(8px)',
                            }}
                          >
                            {product.category}
                          </Tag>
                        </div>
                      }
                    >
                      <div>
                        {/* 2. Typography & Description (AliExpress style) */}
                        <Paragraph
                          ellipsis={{ rows: 2 }}
                          style={{
                            fontSize: 14,
                            color: '#334155',
                            marginBottom: 8,
                            lineHeight: 1.4,
                            height: 40,
                          }}
                        >
                          {product.name}
                        </Paragraph>

                        {/* 3. Price & Discount Cluster */}
                        <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 4 }}>
                          <Text
                            style={{
                              fontSize: 20,
                              fontWeight: 700,
                              color: '#0f172a',
                            }}
                          >
                            Rs. {product.price?.toLocaleString()}
                          </Text>
                          <span style={{ color: '#ff4d4f', marginLeft: 8, fontSize: 13, fontWeight: 700 }}>
                            {mockDiscount}% off
                          </span>
                        </div>

                        {/* 4. Stock Left & Sales Velocity Trackers */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                          <Text style={{ fontSize: 12, color: '#64748b' }}>
                            MOQ: 1 item | {product.countInStock} left
                          </Text>
                          <Text style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>
                            {mockSold} sold
                          </Text>
                        </div>

                        {/* 5. Trust Badges */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
                          <Tag color="blue" bordered={false} style={{ fontWeight: 600, fontSize: 10, margin: 0, padding: '0 6px', borderRadius: 4 }}>
                            Verified
                          </Tag>
                          <Text style={{ fontSize: 11, color: '#94a3b8' }}>
                            1 yr · LuxeStore
                          </Text>
                        </div>

                        {/* Actions Row */}
                        <Row gutter={8}>
                          <Col flex="none">
                            <Tooltip title="View Details">
                              <Button
                                icon={<EyeOutlined />}
                                onClick={() => navigate(`/product/${product._id}`)}
                                style={{ borderRadius: 9, borderColor: '#e2e8f0', color: '#64748b' }}
                              />
                            </Tooltip>
                          </Col>
                          <Col flex="auto">
                            <Button
                              type="primary"
                              block
                              icon={<ShoppingCartOutlined />}
                              disabled={outOfStock}
                              loading={addingId === product._id}
                              onClick={() => handleAddToCart(product)}
                              style={{
                                borderRadius: 9,
                                fontWeight: 600,
                                background: outOfStock
                                  ? undefined
                                  : 'linear-gradient(135deg,#6366f1,#818cf8)',
                                border: 'none',
                              }}
                            >
                              {outOfStock ? 'Out of Stock' : 'Add to Cart'}
                            </Button>
                          </Col>
                        </Row>
                      </div>
                    </Card>
                  </div>
                </Col>
              );
            })}
          </Row>
        )}
      </div>
    </>
  );
}

export default Home;