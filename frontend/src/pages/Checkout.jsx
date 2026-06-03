import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import {
  Steps,
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  Typography,
  Divider,
  Alert,
  Tag,
  Space,
  List,
} from 'antd';
import {
  CheckCircleOutlined,
  TruckOutlined,
  CreditCardOutlined,
  PhoneOutlined,
  HomeOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TextArea } = Input;

const CHECKOUT_STEPS = [
  { title: 'Cart Review', icon: <ShoppingCartOutlined /> },
  { title: 'Shipping Details', icon: <TruckOutlined /> },
  { title: 'Confirm Order', icon: <CreditCardOutlined /> },
];

function Checkout() {
  const { cart, clearCart, user } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // Step 0=done, 1=current, 2=next
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!user) {
      toast.error('Please login to access checkout! 🔒');
      navigate('/login');
    } else if (cart.length === 0) {
      toast.warning('Your cart is empty. Add some products first! 🛒');
      navigate('/');
    }
  }, [user, cart, navigate]);

  const handlePlaceOrder = async (values) => {
    setLoading(true);
    setCurrentStep(2); // advance steps UI

    const orderItems = cart.map(item => ({
      productId: item._id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      image: item.image,
    }));

    try {
      const res = await fetch('http://localhost:5000/api/orders/place', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id || user.id,
          items: orderItems,
          totalAmount,
          shippingAddress: values.address,
          phone: values.phone,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Order placed successfully! 🎉');
        clearCart();
        navigate('/my-orders');
      } else {
        setCurrentStep(1);
        toast.error(data.message || 'Something went wrong');
      }
    } catch {
      setCurrentStep(1);
      toast.error('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  if (!user || cart.length === 0) return null;

  return (
    <div style={{ padding: '40px 5%', maxWidth: 900, margin: '0 auto' }}>

      {/* ── Steps Progress Bar ──────────────────────────────────────────── */}
      <Card
        style={{ borderRadius: 16, marginBottom: 32, border: '1px solid #f1f5f9' }}
        bodyStyle={{ padding: '20px 28px' }}
      >
        <Steps
          current={currentStep}
          items={CHECKOUT_STEPS}
          style={{ maxWidth: 600, margin: '0 auto' }}
        />
      </Card>

      <Row gutter={[32, 24]}>
        {/* ── Shipping Form ─────────────────────────────────────────────── */}
        <Col xs={24} lg={14}>
          <Card
            title={
              <Space>
                <TruckOutlined style={{ color: '#6366f1' }} />
                <Text style={{ fontWeight: 700, fontSize: 16 }}>Shipping Details</Text>
              </Space>
            }
            style={{ borderRadius: 16, border: '1px solid #f1f5f9' }}
            bodyStyle={{ padding: '24px 28px' }}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handlePlaceOrder}
              requiredMark={false}
              validateTrigger="onBlur"
              size="large"
            >
              <Form.Item
                name="address"
                label={
                  <Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>
                    Shipping Address
                  </Text>
                }
                rules={[
                  { required: true, message: 'Shipping address is required' },
                  { min: 10, message: 'Please enter a complete address (min 10 characters)' },
                ]}
              >
                <TextArea
                  prefix={<HomeOutlined />}
                  rows={3}
                  placeholder="Enter your full home or delivery address…"
                  style={{ resize: 'none', borderRadius: 10 }}
                />
              </Form.Item>

              <Form.Item
                name="phone"
                label={
                  <Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>
                    Phone Number
                  </Text>
                }
                rules={[
                  { required: true, message: 'Phone number is required' },
                  {
                    pattern: /^\+?[0-9]{9,15}$/,
                    message: 'Enter a valid phone number (e.g. 0771234567 or +94771234567)',
                  },
                ]}
              >
                <Input
                  prefix={<PhoneOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="e.g. 0771234567 or +94771234567"
                  maxLength={16}
                />
              </Form.Item>

              {/* Payment Method */}
              <Alert
                icon={<DollarOutlined />}
                message="Payment Method: Cash on Delivery (COD)"
                description="Pay with cash when your order arrives at your doorstep."
                type="info"
                showIcon
                style={{ borderRadius: 12, marginBottom: 24 }}
              />

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
                icon={<CheckCircleOutlined />}
                style={{
                  height: 52,
                  fontWeight: 700,
                  fontSize: 16,
                  background: 'linear-gradient(135deg,#10b981,#059669)',
                  border: 'none',
                  borderRadius: 12,
                  boxShadow: '0 6px 20px rgba(16,185,129,0.35)',
                }}
              >
                {loading ? 'Placing Your Order…' : 'Confirm & Place Order 📦'}
              </Button>
            </Form>
          </Card>
        </Col>

        {/* ── Order Summary Panel ───────────────────────────────────────── */}
        <Col xs={24} lg={10}>
          <Card
            title={
              <Space>
                <ShoppingCartOutlined style={{ color: '#6366f1' }} />
                <Text style={{ fontWeight: 700, fontSize: 16 }}>Order Summary</Text>
              </Space>
            }
            style={{
              borderRadius: 16,
              border: '1px solid #f1f5f9',
              position: 'sticky',
              top: 80,
            }}
            bodyStyle={{ padding: '16px 20px' }}
          >
            {/* Items list */}
            <List
              dataSource={cart}
              renderItem={item => (
                <List.Item style={{ padding: '10px 0', borderBottom: '1px solid #f8fafc' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 8, border: '1px solid #f1f5f9', flexShrink: 0 }}
                      onError={e => { e.target.src = 'https://via.placeholder.com/44'; }}
                    />
                    <div style={{ flex: 1 }}>
                      <Text style={{ fontSize: 13, color: '#1e293b', fontWeight: 600, display: 'block', lineHeight: 1.3 }}>
                        {item.name}
                      </Text>
                      <Text style={{ fontSize: 12, color: '#94a3b8' }}>×{item.quantity}</Text>
                    </div>
                    <Text style={{ fontWeight: 700, color: '#1e293b', fontSize: 13, flexShrink: 0 }}>
                      Rs. {(item.price * item.quantity).toLocaleString()}
                    </Text>
                  </div>
                </List.Item>
              )}
            />

            <Divider style={{ margin: '12px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ color: '#64748b' }}>Items ({totalItems})</Text>
              <Text style={{ fontWeight: 600 }}>Rs. {totalAmount?.toLocaleString()}</Text>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <Text style={{ color: '#64748b' }}>Shipping</Text>
              <Tag color="success" style={{ borderRadius: 6, fontWeight: 700 }}>FREE</Tag>
            </div>

            <Divider style={{ margin: '0 0 16px' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Total Payable</Text>
              <Text style={{ fontSize: 18, fontWeight: 800, color: '#10b981' }}>
                Rs. {totalAmount?.toLocaleString()}
              </Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Checkout;