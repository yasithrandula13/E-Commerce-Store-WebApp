import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import {
  Row,
  Col,
  Card,
  List,
  Button,
  InputNumber,
  Typography,
  Divider,
  Empty,
  Tag,
  Space,
  Tooltip,
} from 'antd';
import {
  DeleteOutlined,
  ShoppingOutlined,
  ArrowRightOutlined,
  LockOutlined,
  GiftOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

function Cart() {
  const { cart, updateQuantity, removeFromCart, user } = useContext(AppContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    navigate(user ? '/checkout' : '/login');
  };

  // ── Empty cart state ──────────────────────────────────────────────────────
  if (cart.length === 0) {
    return (
      <div
        style={{
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 5%',
        }}
      >
        <Empty
          image={
            <ShoppingOutlined
              style={{ fontSize: 80, color: '#e2e8f0', display: 'block', marginBottom: -8 }}
            />
          }
          description={
            <div style={{ textAlign: 'center' }}>
              <Title level={4} style={{ color: '#1e293b', marginBottom: 8 }}>
                Your cart is empty
              </Title>
              <Text style={{ color: '#94a3b8', fontSize: 15 }}>
                Looks like you haven't added anything yet.
              </Text>
            </div>
          }
        >
          <Button
            type="primary"
            size="large"
            icon={<ShoppingOutlined />}
            onClick={() => navigate('/')}
            style={{
              background: 'linear-gradient(135deg,#6366f1,#818cf8)',
              border: 'none',
              fontWeight: 700,
              borderRadius: 12,
              height: 48,
              paddingInline: 28,
            }}
          >
            Start Shopping
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 5%', maxWidth: 1100, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 32 }}>
        <Title level={3} style={{ margin: 0, fontWeight: 800, color: '#0f172a' }}>
          Shopping Cart
        </Title>
        <Text style={{ color: '#94a3b8', fontSize: 14 }}>
          {totalItems} item{totalItems !== 1 ? 's' : ''}
        </Text>
      </div>

      <Row gutter={[32, 24]}>
        {/* ── Items List ──────────────────────────────────────────────────── */}
        <Col xs={24} lg={16}>
          <List
            dataSource={cart}
            renderItem={item => (
              <List.Item style={{ padding: 0, marginBottom: 16, border: 'none' }}>
                <Card
                  style={{
                    width: '100%',
                    borderRadius: 16,
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                  }}
                  bodyStyle={{ padding: '16px 20px' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      flexWrap: 'wrap',
                    }}
                  >
                    {/* Thumbnail */}
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: 88,
                        height: 88,
                        objectFit: 'cover',
                        borderRadius: 12,
                        border: '1px solid #f1f5f9',
                        flexShrink: 0,
                      }}
                      onError={e => { e.target.src = 'https://via.placeholder.com/88?text=?'; }}
                    />

                    {/* Item details */}
                    <div style={{ flex: 1, minWidth: 140 }}>
                      <Text
                        strong
                        style={{ fontSize: 15, color: '#1e293b', display: 'block', marginBottom: 4 }}
                      >
                        {item.name}
                      </Text>
                      <Text style={{ color: '#64748b', fontSize: 14 }}>
                        {`Rs. ${item.price?.toLocaleString()}`} each
                      </Text>
                      <div style={{ marginTop: 8 }}>
                        <Button
                          type="text"
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() => removeFromCart(item._id)}
                          style={{ paddingLeft: 0, fontWeight: 600, fontSize: 13 }}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>

                    {/* Quantity selector */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                      <InputNumber
                        min={1}
                        max={item.countInStock || 99}
                        value={item.quantity}
                        onChange={v => updateQuantity(item._id, v)}
                        size="middle"
                        style={{ width: 90, borderRadius: 9 }}
                      />
                      <Text style={{ fontWeight: 700, color: '#10b981', fontSize: 15 }}>
                        {`Rs. ${(item.price * item.quantity).toLocaleString()}`}
                      </Text>
                    </div>
                  </div>
                </Card>
              </List.Item>
            )}
          />
        </Col>

        {/* ── Order Summary Card ──────────────────────────────────────────── */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <Text style={{ fontWeight: 700, fontSize: 16, color: '#1e293b' }}>
                Order Summary
              </Text>
            }
            style={{
              borderRadius: 16,
              border: '1px solid #f1f5f9',
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              position: 'sticky',
              top: 80,
            }}
            bodyStyle={{ padding: '16px 20px' }}
          >
            {/* Line items */}
            <div style={{ marginBottom: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f8fafc' }}>
                <Text style={{ color: '#64748b' }}>Subtotal ({totalItems} items)</Text>
                <Text style={{ fontWeight: 600, color: '#1e293b' }}>
                  {`Rs. ${subtotal.toLocaleString()}`}
                </Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f8fafc' }}>
                <Space>
                  <Text style={{ color: '#64748b' }}>Shipping</Text>
                  <GiftOutlined style={{ color: '#10b981', fontSize: 13 }} />
                </Space>
                <Tag color="success" style={{ borderRadius: 6, fontWeight: 700 }}>FREE</Tag>
              </div>
            </div>

            <Divider style={{ margin: '12px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <Text style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Total</Text>
              <Text style={{ fontSize: 18, fontWeight: 800, color: '#10b981' }}>
                {`Rs. ${subtotal.toLocaleString()}`}
              </Text>
            </div>

            <Button
              type="primary"
              size="large"
              block
              icon={user ? <ArrowRightOutlined /> : <LockOutlined />}
              onClick={handleCheckout}
              style={{
                height: 48,
                fontWeight: 700,
                fontSize: 15,
                background: 'linear-gradient(135deg,#6366f1,#818cf8)',
                border: 'none',
                borderRadius: 12,
                boxShadow: '0 6px 20px rgba(99,102,241,0.35)',
              }}
            >
              {user ? 'Proceed to Checkout' : 'Login to Checkout'}
            </Button>

            <Button
              type="text"
              block
              onClick={() => navigate('/')}
              style={{ marginTop: 10, color: '#64748b', fontWeight: 600 }}
            >
              ← Continue Shopping
            </Button>

            {/* Trust badges */}
            <Divider style={{ margin: '16px 0 12px' }} />
            <div style={{ textAlign: 'center' }}>
              {['🔒 Secure Checkout', '🚚 Free Delivery', '↩️ Easy Returns'].map((badge, i) => (
                <Text
                  key={i}
                  style={{ color: '#94a3b8', fontSize: 12, display: 'block', marginBottom: 4 }}
                >
                  {badge}
                </Text>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Cart;