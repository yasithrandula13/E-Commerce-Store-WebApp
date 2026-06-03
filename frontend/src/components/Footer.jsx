import { useContext } from 'react';
import { Row, Col, Typography, Space, Button, Tag, Avatar, Divider, Layout } from 'antd';
import {
  FacebookOutlined,
  InstagramOutlined,
  TwitterOutlined,
  AppleOutlined,
  AndroidOutlined,
  CloudDownloadOutlined,
  SafetyCertificateOutlined,
  CarOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { ThemeContext } from '../App';

const { Footer: AntFooter } = Layout;
const { Title, Text, Paragraph } = Typography;

function Footer() {
  const { isDark } = useContext(ThemeContext);

  const footerBg = isDark ? '#0f172a' : '#ffffff';
  const borderCol = isDark ? '#1e293b' : '#f1f5f9';
  const textCol = isDark ? '#94a3b8' : '#64748b';
  const titleCol = isDark ? '#f1f5f9' : '#1e293b';

  return (
    <AntFooter
      style={{
        backgroundColor: footerBg,
        borderTop: `1px solid ${borderCol}`,
        padding: '50px 5% 30px',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
        marginTop: 'auto',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Row gutter={[32, 24]}>
          {/* Column 1: Brand & Socials */}
          <Col xs={24} sm={12} md={6}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 900,
                  color: '#fff',
                  boxShadow: '0 4px 10px rgba(99,102,241,0.3)',
                }}
              >
                L
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: titleCol,
                  letterSpacing: '-0.5px',
                }}
              >
                LUXE<span style={{ color: '#6366f1' }}>STORE</span>
              </span>
            </div>
            <Paragraph style={{ color: textCol, fontSize: 13, lineHeight: 1.6 }}>
              LuxeStore is your premium destination for highly curated, professional-grade enterprise lifestyle products and hardware. Engineered for excellence.
            </Paragraph>
            <Space size={12}>
              <Button
                type="text"
                shape="circle"
                icon={<FacebookOutlined />}
                style={{ color: textCol, fontSize: 18 }}
                onClick={() => window.open('https://facebook.com', '_blank')}
              />
              <Button
                type="text"
                shape="circle"
                icon={<InstagramOutlined />}
                style={{ color: textCol, fontSize: 18 }}
                onClick={() => window.open('https://instagram.com', '_blank')}
              />
              <Button
                type="text"
                shape="circle"
                icon={<TwitterOutlined />}
                style={{ color: textCol, fontSize: 18 }}
                onClick={() => window.open('https://twitter.com', '_blank')}
              />
            </Space>
          </Col>

          {/* Column 2: Trust Badges */}
          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: titleCol, fontWeight: 700, marginBottom: 18 }}>
              Our Trust Guarantees
            </Title>
            <Space direction="vertical" size={14} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar
                  icon={<SafetyCertificateOutlined />}
                  style={{ background: 'rgba(99,102,241,0.12)', color: '#6366f1' }}
                />
                <div>
                  <Text strong style={{ color: titleCol, fontSize: 13, display: 'block' }}>Secure Checkout</Text>
                  <Text style={{ color: textCol, fontSize: 12 }}>100% SSL Bank-grade encryption</Text>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar
                  icon={<CarOutlined />}
                  style={{ background: 'rgba(16,185,129,0.12)', color: '#10b981' }}
                />
                <div>
                  <Text strong style={{ color: titleCol, fontSize: 13, display: 'block' }}>Free Delivery</Text>
                  <Text style={{ color: textCol, fontSize: 12 }}>On orders above Rs. 5,000</Text>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar
                  icon={<ReloadOutlined />}
                  style={{ background: 'rgba(245,158,11,0.12)', color: '#f59e0b' }}
                />
                <div>
                  <Text strong style={{ color: titleCol, fontSize: 13, display: 'block' }}>Easy Returns</Text>
                  <Text style={{ color: textCol, fontSize: 12 }}>Hassle-free 30-day refunds</Text>
                </div>
              </div>
            </Space>
          </Col>

          {/* Column 3: Payment Partners */}
          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: titleCol, fontWeight: 700, marginBottom: 18 }}>
              Accepted Payments
            </Title>
            <Paragraph style={{ color: textCol, fontSize: 13, marginBottom: 12 }}>
              We support standard trusted localized and international payment partners.
            </Paragraph>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <Tag
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 12,
                  color: isDark ? '#fff' : '#0f172a',
                  background: isDark ? '#1e293b' : '#f8fafc',
                  border: `1px solid ${borderCol}`,
                  cursor: 'default',
                }}
              >
                💳 VISA
              </Tag>
              <Tag
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 12,
                  color: isDark ? '#fff' : '#0f172a',
                  background: isDark ? '#1e293b' : '#f8fafc',
                  border: `1px solid ${borderCol}`,
                  cursor: 'default',
                }}
              >
                💳 MasterCard
              </Tag>
              <Tag
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 12,
                  color: isDark ? '#fff' : '#0f172a',
                  background: isDark ? '#1e293b' : '#f8fafc',
                  border: `1px solid ${borderCol}`,
                  cursor: 'default',
                }}
              >
                💳 AMEX
              </Tag>
              <Tag
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontWeight: 700,
                  fontSize: 12,
                  color: '#10b981',
                  background: 'rgba(16,185,129,0.12)',
                  border: '1px solid rgba(16,185,129,0.2)',
                  cursor: 'default',
                }}
              >
                📦 COD (Cash on Delivery)
              </Tag>
            </div>
          </Col>

          {/* Column 4: App Download Prompts */}
          <Col xs={24} sm={12} md={6}>
            <Title level={5} style={{ color: titleCol, fontWeight: 700, marginBottom: 18 }}>
              Download LuxeStore App
            </Title>
            <Paragraph style={{ color: textCol, fontSize: 13, marginBottom: 16 }}>
              Get updates and track deliveries inside our lightning-fast mobile platform.
            </Paragraph>
            <Space direction="vertical" size={10} style={{ width: '100%' }}>
              <Button
                icon={<AppleOutlined />}
                block
                style={{
                  height: 40,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDark ? '#1e293b' : '#0f172a',
                  color: '#fff',
                  border: 'none',
                }}
                onClick={() => window.open('https://apple.com/app-store', '_blank')}
              >
                Download on the App Store
              </Button>
              <Button
                icon={<AndroidOutlined />}
                block
                style={{
                  height: 40,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#10b981',
                  color: '#fff',
                  border: 'none',
                }}
                onClick={() => window.open('https://play.google.com', '_blank')}
              >
                Get it on Google Play
              </Button>
              <Button
                icon={<CloudDownloadOutlined />}
                block
                style={{
                  height: 40,
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: isDark ? '#334155' : '#f1f5f9',
                  color: isDark ? '#f1f5f9' : '#0f172a',
                  border: `1px solid ${borderCol}`,
                }}
                onClick={() => window.open('https://appgallery.huawei.com', '_blank')}
              >
                Explore on AppGallery
              </Button>
            </Space>
          </Col>
        </Row>

        <Divider style={{ margin: '24px 0', borderColor: borderCol }} />

        <div style={{ textAlign: 'center' }}>
          <Text style={{ color: textCol, fontSize: 12 }}>
            © {new Date().getFullYear()} LuxeStore Inc. All rights reserved. Engineered for Premium High-Conversion Enterprise.
          </Text>
        </div>
      </div>
    </AntFooter>
  );
}

export default Footer;
