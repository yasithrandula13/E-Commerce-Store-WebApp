import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Form,
  Input,
  Button,
  Typography,
  Divider,
  Alert,
  Result,
} from 'antd';
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  CheckCircleOutlined,
  ShoppingOutlined,
  GoogleOutlined,
  FacebookOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const FEATURES = [
  'Access exclusive member deals',
  'Track your orders in real-time',
  'Earn reward points on purchases',
];

function Register() {
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    setLoading(true);
    setServerError('');
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 2500);
      } else {
        setServerError(data.message || 'Registration failed. Try again.');
      }
    } catch {
      setServerError('Server connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'stretch' }}>
      {/* ── Left Branding Panel ───────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          background: 'linear-gradient(145deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '60px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="auth-left-panel"
      >
        <style>{`@media (max-width: 767px) { .auth-left-panel { display: none !important; } .auth-right-panel { flex: 1; padding: 40px 24px; } }`}</style>

        <div style={{ position: 'absolute', top: '15%', right: '12%', width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: 'linear-gradient(135deg,#6366f1,#818cf8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '0 8px 32px rgba(99,102,241,0.5)',
            }}
          >
            <ShoppingOutlined style={{ fontSize: 32, color: '#fff' }} />
          </div>
          <Title level={2} style={{ color: '#fff', margin: '0 0 12px', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Join LuxeStore
          </Title>
          <Text style={{ color: '#94a3b8', fontSize: 15, display: 'block', maxWidth: 280 }}>
            Create your account and start your premium shopping journey today.
          </Text>
          <Divider style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '32px 0' }} />
          {FEATURES.map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: '#cbd5e1', fontSize: 14 }}>
              <CheckCircleOutlined style={{ color: '#10b981', fontSize: 16, flexShrink: 0 }} />
              {feat}
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Form Panel ──────────────────────────────────────────── */}
      <div
        className="auth-right-panel"
        style={{
          flex: '0 0 480px',
          backgroundColor: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '60px 48px',
        }}
      >
        {success ? (
          <Result
            status="success"
            title="Account Created!"
            subTitle="Redirecting you to login in a moment…"
            icon={<CheckCircleOutlined style={{ color: '#10b981', fontSize: 64 }} />}
          />
        ) : (
          <>
            <div style={{ marginBottom: 36 }}>
              <Title level={3} style={{ margin: '0 0 8px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px' }}>
                Create your account ✨
              </Title>
              <Text style={{ color: '#64748b', fontSize: 15 }}>
                Join thousands of happy LuxeStore shoppers
              </Text>
            </div>

            {serverError && (
              <Alert
                message={serverError}
                type="error"
                showIcon
                closable
                onClose={() => setServerError('')}
                style={{ marginBottom: 20, borderRadius: 10 }}
              />
            )}

            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              requiredMark={false}
              validateTrigger="onBlur"
              size="large"
            >
              <Form.Item
                name="name"
                label={<Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>Full Name</Text>}
                rules={[
                  { required: true, message: 'Full name is required' },
                  { min: 2, message: 'Name must be at least 2 characters' },
                ]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="John Doe"
                  autoComplete="name"
                />
              </Form.Item>

              <Form.Item
                name="email"
                label={<Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>Email Address</Text>}
                rules={[
                  { required: true, message: 'Email is required' },
                  { type: 'email', message: 'Please enter a valid email address' },
                ]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label={<Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>Password</Text>}
                rules={[
                  { required: true, message: 'Password is required' },
                  { min: 6, message: 'Password must be at least 6 characters' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Min. 6 characters"
                  autoComplete="new-password"
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 16, marginTop: 8 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  block
                  loading={loading}
                  icon={<UserOutlined />}
                  style={{
                    height: 48,
                    fontWeight: 700,
                    fontSize: 15,
                    background: 'linear-gradient(135deg,#6366f1,#818cf8)',
                    border: 'none',
                    borderRadius: 12,
                    boxShadow: '0 6px 20px rgba(99,102,241,0.4)',
                  }}
                >
                  {loading ? 'Creating Account…' : 'Create Account'}
                </Button>
              </Form.Item>
            </Form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10, marginBottom: 10 }}>
              <Button
                icon={<GoogleOutlined />}
                onClick={() => toast.info('Google one-click sign-up simulation 🚀')}
                style={{
                  height: 44,
                  borderRadius: 10,
                  fontWeight: 600,
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                }}
              >
                Sign Up with Google
              </Button>
              <Button
                icon={<FacebookOutlined />}
                onClick={() => toast.info('Facebook one-click sign-up simulation 🚀')}
                style={{
                  height: 44,
                  borderRadius: 10,
                  fontWeight: 600,
                  background: '#1877f2',
                  color: '#fff',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(24,119,242,0.2)',
                }}
              >
                Sign Up with Facebook
              </Button>
            </div>

            <Divider style={{ color: '#94a3b8', fontSize: 13 }}>or</Divider>
            <Text style={{ textAlign: 'center', display: 'block', color: '#64748b', fontSize: 14 }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#6366f1', fontWeight: 700, textDecoration: 'none' }}>
                Sign in →
              </Link>
            </Text>
          </>
        )}
      </div>
    </div>
  );
}

export default Register;