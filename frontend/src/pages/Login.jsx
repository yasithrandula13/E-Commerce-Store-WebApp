import { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import {
  Form,
  Input,
  Button,
  Typography,
  Divider,
  Alert,
} from 'antd';
import {
  MailOutlined,
  LockOutlined,
  ArrowRightOutlined,
  ShoppingOutlined,
  GoogleOutlined,
  FacebookOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const AUTH_PANEL_STYLE = `
  @keyframes authFadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

function Login() {
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AppContext);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    setLoading(true);
    setServerError('');
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: values.email, password: values.password }),
      });
      const data = await res.json();
      if (data.success) {
        login(data.user, data.token);
        toast.success(`Welcome back, ${data.user.name?.split(' ')[0]}! 👋`);
        navigate('/');
      } else {
        setServerError(data.message || 'Login failed. Please try again.');
      }
    } catch {
      setServerError('Server connection failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{AUTH_PANEL_STYLE}</style>
      <div
        style={{
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'stretch',
        }}
      >
        {/* ── Left Branding Panel ──────────────────────────────────────── */}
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
          {/* Decorative blobs */}
          <div style={{ position: 'absolute', top: '10%', left: '10%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 65%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '15%', right: '8%', width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, transparent 65%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', animation: 'authFadeIn 0.8s ease both' }}>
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
              LuxeStore
            </Title>
            <Text style={{ color: '#94a3b8', fontSize: 15, lineHeight: 1.6, display: 'block', maxWidth: 280 }}>
              Your premium destination for curated lifestyle products.
            </Text>
            <Divider style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '32px 0' }} />
            {['Free Shipping on All Orders', 'Secure Payment Gateway', '30-Day Easy Returns'].map((feat, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, color: '#cbd5e1', fontSize: 14 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#818cf8', flexShrink: 0 }} />
                {feat}
              </div>
            ))}
          </div>

          {/* Hide on small screens */}
          <style>{`@media (max-width: 767px) { .auth-left-panel { display: none !important; } }`}</style>
        </div>

        {/* ── Right Form Panel ─────────────────────────────────────────── */}
        <div
          style={{
            flex: '0 0 480px',
            backgroundColor: '#fff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '60px 48px',
            animation: 'authFadeIn 0.6s ease both 0.1s',
          }}
          className="auth-right-panel"
        >
          <style>{`@media (max-width: 767px) { .auth-right-panel { flex: 1; padding: 40px 24px; } }`}</style>

          <div style={{ marginBottom: 36 }}>
            <Title level={3} style={{ margin: '0 0 8px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.5px' }}>
              Welcome back 👋
            </Title>
            <Text style={{ color: '#64748b', fontSize: 15 }}>
              Sign in to your LuxeStore account
            </Text>
          </div>

          {serverError && (
            <Alert
              message={serverError}
              type="error"
              showIcon
              style={{ marginBottom: 20, borderRadius: 10 }}
              closable
              onClose={() => setServerError('')}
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
              rules={[{ required: true, message: 'Password is required' }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16, marginTop: 8 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                icon={<ArrowRightOutlined />}
                style={{
                  height: 48,
                  fontWeight: 700,
                  fontSize: 15,
                  background: 'linear-gradient(135deg,#6366f1,#818cf8)',
                  border: 'none',
                  borderRadius: 12,
                  boxShadow: '0 6px 20px rgba(99,102,241,0.4)',
                  letterSpacing: '0.2px',
                }}
              >
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </Form.Item>
          </Form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10, marginBottom: 10 }}>
            <Button
              icon={<GoogleOutlined />}
              onClick={() => toast.info('Google one-click login simulation 🚀')}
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
              Sign In with Google
            </Button>
            <Button
              icon={<FacebookOutlined />}
              onClick={() => toast.info('Facebook one-click login simulation 🚀')}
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
              Sign In with Facebook
            </Button>
          </div>

          <Divider style={{ color: '#94a3b8', fontSize: 13 }}>or</Divider>

          <Text style={{ textAlign: 'center', display: 'block', color: '#64748b', fontSize: 14 }}>
            New to LuxeStore?{' '}
            <Link
              to="/register"
              style={{ color: '#6366f1', fontWeight: 700, textDecoration: 'none' }}
            >
              Create a free account →
            </Link>
          </Text>
        </div>
      </div>
    </>
  );
}

export default Login;