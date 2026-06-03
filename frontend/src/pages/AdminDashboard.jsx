import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

// ─── Ant Design Core ──────────────────────────────────────────────────────────
import {
  ConfigProvider,
  theme,
  Layout,
  Card,
  Avatar,
  Badge,
  Tabs,
  Table,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  Button,
  Popconfirm,
  Spin,
  Tag,
  Space,
  Typography,
  Tooltip,
  Divider,
  Row,
  Col,
} from 'antd';

// ─── Ant Design Icons ─────────────────────────────────────────────────────────
import {
  PlusCircleOutlined,
  ShoppingCartOutlined,
  StockOutlined,
  UserOutlined,
  DeleteOutlined,
  InboxOutlined,
  ReloadOutlined,
  CrownOutlined,
  TeamOutlined,
  AppstoreOutlined,
  LoadingOutlined,
  PrinterOutlined,
  WarningOutlined,
} from '@ant-design/icons';

const { Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;
const { Dragger } = Upload;
const { darkAlgorithm } = theme;

// ─── Token palette (Zinc / Slate dark) ───────────────────────────────────────
const DARK_TOKEN = {
  colorPrimary: '#6366f1',
  colorBgBase: '#0f172a',
  colorBgContainer: '#1e293b',
  colorBgElevated: '#1e293b',
  colorBgLayout: '#0f172a',
  colorBorder: '#334155',
  colorText: '#f1f5f9',
  colorTextSecondary: '#94a3b8',
  colorTextTertiary: '#64748b',
  borderRadius: 10,
  borderRadiusLG: 14,
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  colorSuccess: '#10b981',
  colorWarning: '#f59e0b',
  colorError: '#ef4444',
  colorInfo: '#38bdf8',
};

// ─── Status tag colours ───────────────────────────────────────────────────────
const STATUS_COLOR = {
  Received: { color: '#10b981', bg: 'rgba(16,185,129,0.12)', label: 'Received' },
  Processing: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', label: 'Processing' },
  Pending: { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)', label: 'Pending' },
  Shipped: { color: '#38bdf8', bg: 'rgba(56,189,248,0.12)', label: 'Shipped' },
  Delivered: { color: '#6366f1', bg: 'rgba(99,102,241,0.12)', label: 'Delivered' },
  Cancelled: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', label: 'Cancelled' },
};

function getStatusTag(status) {
  const s = STATUS_COLOR[status] || { color: '#94a3b8', bg: 'rgba(148,163,184,0.12)', label: status };
  return (
    <span style={{
      display: 'inline-block',
      padding: '3px 12px',
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 700,
      color: s.color,
      background: s.bg,
      border: `1px solid ${s.color}30`,
      letterSpacing: '0.3px',
    }}>
      {s.label}
    </span>
  );
}

// ─── Small reusable stat card ─────────────────────────────────────────────────
function StatCard({ icon, label, value, color }) {
  return (
    <Card
      style={{
        background: 'linear-gradient(135deg, #1e293b 60%, #0f172a)',
        border: '1px solid #334155',
        borderRadius: 14,
        flex: 1,
        minWidth: 140,
      }}
      bodyStyle={{ padding: '18px 22px' }}
    >
      <Space direction="vertical" size={2}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 22, color }}>{icon}</span>
          <Text style={{ color: '#94a3b8', fontSize: 13 }}>{label}</Text>
        </div>
        <Title level={3} style={{ margin: 0, color: '#f1f5f9', lineHeight: 1.2 }}>
          {value}
        </Title>
      </Space>
    </Card>
  );
}

// ─── PDF Invoice Generator ────────────────────────────────────────────────────
function printInvoice(order) {
  const items = order.items || [];
  const itemRows = items.map((it, i) => `
    <tr style="border-bottom:1px solid #f1f5f9;">
      <td style="padding:10px 12px;color:#374151;">${i + 1}</td>
      <td style="padding:10px 12px;color:#111827;font-weight:600;">${it.name}</td>
      <td style="padding:10px 12px;text-align:center;color:#374151;">${it.quantity}</td>
      <td style="padding:10px 12px;text-align:right;color:#374151;">Rs. ${(it.price || 0).toLocaleString()}</td>
      <td style="padding:10px 12px;text-align:right;color:#111827;font-weight:700;">
        Rs. ${((it.price || 0) * it.quantity).toLocaleString()}
      </td>
    </tr>
  `).join('');

  const orderId = order._id ? order._id.toString().slice(-10).toUpperCase() : 'N/A';
  const date = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })
    : new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice #${orderId} — LuxeStore</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'Segoe UI',system-ui,sans-serif; background:#fff; color:#111827; padding:40px; }
    .header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:40px; }
    .brand { font-size:26px; font-weight:900; color:#6366f1; letter-spacing:-0.5px; }
    .brand span { color:#111827; }
    .invoice-meta h2 { font-size:14px; font-weight:700; color:#6b7280; text-transform:uppercase; letter-spacing:1px; }
    .invoice-meta .num { font-size:22px; font-weight:800; color:#111827; }
    .info-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-bottom:36px; background:#f9fafb; padding:20px 24px; border-radius:12px; border:1px solid #f3f4f6; }
    .info-item .lbl { font-size:11px; text-transform:uppercase; letter-spacing:0.8px; color:#9ca3af; font-weight:700; margin-bottom:4px; }
    .info-item .val { font-size:14px; color:#111827; font-weight:600; }
    table { width:100%; border-collapse:collapse; margin-bottom:0; }
    thead th { background:#f9fafb; padding:12px; text-align:left; font-size:12px; text-transform:uppercase; letter-spacing:0.5px; color:#6b7280; font-weight:700; }
    thead th:last-child, thead th:nth-child(4) { text-align:right; }
    thead th:nth-child(3) { text-align:center; }
    .total-row td { padding:14px 12px; font-weight:800; font-size:16px; color:#6366f1; }
    .footer { margin-top:40px; text-align:center; color:#9ca3af; font-size:12px; border-top:1px solid #f3f4f6; padding-top:20px; }
    .status-badge { display:inline-block; padding:4px 12px; border-radius:20px; font-size:12px; font-weight:700; background:#dcfce7; color:#15803d; }
    @media print { body { padding:20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">LUXE<span>STORE</span></div>
      <div style="font-size:13px;color:#6b7280;margin-top:4px;">Premium Shopping Experience</div>
    </div>
    <div class="invoice-meta" style="text-align:right;">
      <h2>Invoice</h2>
      <div class="num">#${orderId}</div>
    </div>
  </div>

  <div class="info-grid">
    <div class="info-item">
      <div class="lbl">Issue Date</div>
      <div class="val">${date}</div>
    </div>
    <div class="info-item">
      <div class="lbl">Order Status</div>
      <div class="val"><span class="status-badge">${order.status || 'Pending'}</span></div>
    </div>
    <div class="info-item">
      <div class="lbl">Order Reference</div>
      <div class="val">#${orderId}</div>
    </div>
    <div class="info-item">
      <div class="lbl">Payment Method</div>
      <div class="val">Cash on Delivery</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Product</th>
        <th style="text-align:center;">Qty</th>
        <th style="text-align:right;">Unit Price</th>
        <th style="text-align:right;">Total</th>
      </tr>
    </thead>
    <tbody>
      ${itemRows}
    </tbody>
    <tfoot>
      <tr style="border-top:2px solid #6366f1;">
        <td colspan="4" class="total-row" style="text-align:right;">Grand Total</td>
        <td class="total-row" style="text-align:right;">Rs. ${(order.totalAmount || 0).toLocaleString()}</td>
      </tr>
    </tfoot>
  </table>

  <div class="footer">
    <p>Thank you for shopping with LuxeStore! &nbsp;|&nbsp; For support: support@luxestore.com</p>
    <p style="margin-top:6px;">This is a computer-generated invoice and requires no signature.</p>
  </div>

  <script>window.onload = () => { window.print(); };</script>
</body>
</html>`;

  const w = window.open('', '_blank', 'width=900,height=700,scrollbars=yes');
  if (w) {
    w.document.write(html);
    w.document.close();
  }
}

// ─── Main Component ───────────────────────────────────────────────────────────
function AdminDashboard() {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const [activeTab, setActiveTab] = useState('add-product');
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [allOrders, setAllOrders] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // ── Guard ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!user || user.isAdmin !== true) {
      toast.error('🔒 Access Denied! Admin access only.');
      navigate('/');
    } else {
      fetchAdminData();
    }
  }, [user, navigate]);

  // ── Fail-Safe Fetch (independent try-catch per resource) ──────────────────
  const fetchAdminData = async () => {
    setLoadingData(true);

    // 1️⃣  ORDERS — with endpoint fallback
    try {
      let orderRes = await fetch('http://localhost:5000/api/orders/all');
      if (orderRes.status === 404) orderRes = await fetch('http://localhost:5000/api/orders');
      const orderData = await orderRes.json();
      if (orderData.success) setAllOrders(orderData.orders ?? []);
      else if (Array.isArray(orderData)) setAllOrders(orderData);
    } catch { console.warn('Orders fetch bypassed.'); }

    // 2️⃣  PRODUCTS
    try {
      const prodRes = await fetch('http://localhost:5000/api/products');
      const prodData = await prodRes.json();
      if (Array.isArray(prodData)) setAllProducts(prodData);
      else if (prodData.products) setAllProducts(prodData.products);
    } catch { console.warn('Products fetch bypassed.'); }

    // 3️⃣  USERS — with endpoint fallback
    try {
      let userRes = await fetch('http://localhost:5000/api/users/all');
      if (userRes.status === 404) userRes = await fetch('http://localhost:5000/api/user/all');
      const userData = await userRes.json();
      if (userData.success && userData.users) setAllUsers(userData.users);
      else if (Array.isArray(userData)) setAllUsers(userData);
      else setAllUsers(userData.users ?? []);
    } catch { console.warn('Users fetch bypassed.'); }

    setLoadingData(false);
  };

  // ── Image Upload ──────────────────────────────────────────────────────────
  const handleCustomUpload = async ({ file, onSuccess, onError }) => {
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const res = await fetch('http://localhost:5000/api/products/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setImageUrl(data.imagePath);
        onSuccess(data);
        toast.success('📷 Image uploaded successfully!');
      } else {
        throw new Error(data.message || 'Upload failed');
      }
    } catch (err) {
      onError(err);
      toast.error('Image upload failed. Try again.');
    } finally {
      setUploading(false);
    }
  };

  // ── Add Product ───────────────────────────────────────────────────────────
  const handleAddProduct = async (values) => {
    if (!imageUrl) { toast.error('Please upload a product image first!'); return; }
    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name, description: values.description,
          price: Number(values.price), image: imageUrl,
          category: values.category, countInStock: Number(values.countInStock),
        }),
      });
      if (res.ok) {
        toast.success('🛒 Product published successfully!');
        form.resetFields();
        setImageUrl('');
        fetchAdminData();
      } else {
        toast.error('Server rejected the request. Check data and retry.');
      }
    } catch { toast.error('Server error. Please try again.'); }
    finally { setSubmitting(false); }
  };

  // ── Delete User ───────────────────────────────────────────────────────────
  const handleDeleteUser = async (id) => {
    try {
      let res = await fetch(`http://localhost:5000/api/users/${id}`, { method: 'DELETE' });
      if (res.status === 404) res = await fetch(`http://localhost:5000/api/user/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) { toast.success(data.message || 'User deleted.'); fetchAdminData(); }
      else toast.error(data.message || 'Could not delete user.');
    } catch { toast.error('Error while deleting user. Try again.'); }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Table column definitions
  // ─────────────────────────────────────────────────────────────────────────

  // ── Orders columns (with Print Invoice action) ────────────────────────────
  const ordersColumns = [
    {
      title: 'Order ID',
      dataIndex: '_id',
      key: '_id',
      width: 120,
      ellipsis: true,
      render: (id) => (
        <Tooltip title={id}>
          <Text code style={{ fontSize: 11, color: '#94a3b8' }}>
            {id?.slice(-8).toUpperCase()}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: 'Items',
      dataIndex: 'items',
      key: 'items',
      render: (items) =>
        items?.length > 0 ? (
          <Space direction="vertical" size={2}>
            {items.map((it, idx) => (
              <Text key={idx} style={{ fontSize: 13, color: '#cbd5e1' }}>
                • {it.name}{' '}
                <Tag style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid #6366f130', color: '#a5b4fc', borderRadius: 6, fontSize: 11 }}>
                  ×{it.quantity}
                </Tag>
              </Text>
            ))}
          </Space>
        ) : (
          <Text style={{ color: '#64748b', fontSize: 12, fontStyle: 'italic' }}>No items</Text>
        ),
    },
    {
      title: 'Total',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      sorter: (a, b) => (a.totalAmount || 0) - (b.totalAmount || 0),
      render: (amt) => (
        <Text style={{ fontWeight: 700, color: '#10b981', fontSize: 14 }}>
          {`Rs. ${(amt || 0).toLocaleString()}`}
        </Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filters: Object.keys(STATUS_COLOR).map((s) => ({ text: s, value: s })),
      onFilter: (val, rec) => rec.status === val,
      render: (status) => getStatusTag(status),
    },
    {
      title: 'Invoice',
      key: 'invoice',
      width: 130,
      render: (_, record) => (
        <Button
          size="small"
          icon={<PrinterOutlined />}
          onClick={() => printInvoice(record)}
          style={{
            borderRadius: 8,
            background: 'rgba(99,102,241,0.12)',
            border: '1px solid rgba(99,102,241,0.3)',
            color: '#a5b4fc',
            fontWeight: 600,
            fontSize: 12,
          }}
        >
          Print Invoice
        </Button>
      ),
    },
  ];

  // ── Inventory columns (with Low Stock Alert badge) ────────────────────────
  const inventoryColumns = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      width: 70,
      render: (src) => (
        <img
          src={src}
          alt=""
          style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 8, border: '1px solid #334155' }}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/44'; }}
        />
      ),
    },
    {
      title: 'Product',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name) => <Text strong style={{ color: '#f1f5f9' }}>{name}</Text>,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      filters: ['Electronics', 'Fashion', 'Lifestyle'].map((c) => ({ text: c, value: c })),
      onFilter: (val, rec) => rec.category === val,
      render: (cat) => (
        <Tag style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid #6366f130', color: '#a5b4fc', borderRadius: 6 }}>
          {cat}
        </Tag>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      sorter: (a, b) => (a.price || 0) - (b.price || 0),
      render: (p) => (
        <Text style={{ color: '#10b981', fontWeight: 700 }}>
          {`Rs. ${(p || 0).toLocaleString()}`}
        </Text>
      ),
    },
    {
      title: 'Stock',
      dataIndex: 'countInStock',
      key: 'countInStock',
      sorter: (a, b) => (a.countInStock || 0) - (b.countInStock || 0),
      render: (stock) => {
        const isLow = stock > 0 && stock < 3;
        const isOut = stock === 0;
        const color = isOut ? '#ef4444' : isLow ? '#f59e0b' : '#10b981';
        return (
          <Space size={6} wrap>
            <Text style={{ fontWeight: 700, color }}>
              {stock} <span style={{ fontWeight: 400, fontSize: 12, color: '#64748b' }}>units</span>
            </Text>
            {/* ── Low Stock Alert Badge ── */}
            {isLow && (
              <Tag
                icon={<WarningOutlined />}
                color="error"
                style={{
                  borderRadius: 20,
                  fontWeight: 700,
                  fontSize: 11,
                  animation: 'lowStockPulse 1.6s ease-in-out infinite',
                }}
              >
                Low Stock
              </Tag>
            )}
            {isOut && (
              <Tag color="error" style={{ borderRadius: 20, fontWeight: 700, fontSize: 11 }}>
                Out of Stock
              </Tag>
            )}
          </Space>
        );
      },
    },
  ];

  // ── Users columns ─────────────────────────────────────────────────────────
  const usersColumns = [
    {
      title: 'User ID',
      dataIndex: '_id',
      key: '_id',
      width: 150,
      ellipsis: true,
      render: (id) => (
        <Tooltip title={id}>
          <Text code style={{ fontSize: 11, color: '#94a3b8' }}>{id?.slice(-8).toUpperCase()}</Text>
        </Tooltip>
      ),
    },
    {
      title: 'Full Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name?.localeCompare(b.name),
      render: (name) => (
        <Space>
          <Avatar size={30} style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', fontSize: 13, fontWeight: 700 }}>
            {name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Text strong style={{ color: '#f1f5f9' }}>{name}</Text>
        </Space>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email) => <Text style={{ color: '#94a3b8', fontSize: 13 }}>{email}</Text>,
    },
    {
      title: 'Role',
      dataIndex: 'isAdmin',
      key: 'isAdmin',
      filters: [{ text: 'Admin', value: true }, { text: 'Customer', value: false }],
      onFilter: (val, rec) => !!rec.isAdmin === val,
      render: (isAdmin) =>
        isAdmin ? (
          <Space size={4}>
            <CrownOutlined style={{ color: '#f59e0b' }} />
            <Text style={{ color: '#f59e0b', fontWeight: 700, fontSize: 13 }}>Admin</Text>
          </Space>
        ) : (
          <Space size={4}>
            <UserOutlined style={{ color: '#94a3b8' }} />
            <Text style={{ color: '#94a3b8', fontSize: 13 }}>Customer</Text>
          </Space>
        ),
    },
    {
      title: 'Action',
      key: 'action',
      width: 120,
      render: (_, record) =>
        record.isAdmin ? (
          <Text style={{ fontSize: 12, color: '#64748b', fontStyle: 'italic' }}>Protected</Text>
        ) : (
          <Popconfirm
            title="Delete User Account"
            description="This action is permanent and cannot be undone."
            okText="Yes, Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true, type: 'primary' }}
            onConfirm={() => handleDeleteUser(record._id)}
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />} style={{ borderRadius: 7 }}>
              Delete
            </Button>
          </Popconfirm>
        ),
    },
  ];

  // ── Add Product Form ──────────────────────────────────────────────────────
  const AddProductTab = () => (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <Card
        style={{ background: 'linear-gradient(145deg, #1e293b 80%, #0f172a)', border: '1px solid #334155', borderRadius: 16 }}
        bodyStyle={{ padding: '32px 36px' }}
      >
        <Space direction="vertical" size={4} style={{ marginBottom: 28 }}>
          <Title level={4} style={{ margin: 0, color: '#f1f5f9', fontWeight: 800 }}>Publish New Product</Title>
          <Text style={{ color: '#64748b', fontSize: 13 }}>Fill in the details below to add a product to your store inventory.</Text>
        </Space>

        <Form form={form} layout="vertical" onFinish={handleAddProduct} requiredMark={false}
          initialValues={{ category: 'Electronics', countInStock: 10 }}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="name"
                label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Product Name</Text>}
                rules={[{ required: true, message: 'Product name is required' }]}>
                <Input placeholder="e.g. Premium Wireless Headphones" size="large"
                  style={{ background: '#0f172a', border: '1px solid #334155', color: '#f1f5f9', borderRadius: 9 }} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="description"
                label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Description</Text>}
                rules={[{ required: true, message: 'Description is required' }]}>
                <TextArea rows={3} placeholder="Short product description..."
                  style={{ background: '#0f172a', border: '1px solid #334155', color: '#f1f5f9', borderRadius: 9, resize: 'none' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="price"
                label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Price (Rs.)</Text>}
                rules={[{ required: true, message: 'Price is required' }]}>
                <InputNumber min={0} placeholder="0.00" size="large" controls={false}
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: 9 }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="countInStock"
                label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Initial Stock Count</Text>}
                rules={[{ required: true, message: 'Stock count is required' }]}>
                <InputNumber min={0} size="large"
                  style={{ width: '100%', background: '#0f172a', border: '1px solid #334155', borderRadius: 9 }} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="category"
                label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Category</Text>}
                rules={[{ required: true, message: 'Category is required' }]}>
                <Select size="large" style={{ borderRadius: 9 }}>
                  <Option value="Electronics">Electronics</Option>
                  <Option value="Fashion">Fashion</Option>
                  <Option value="Lifestyle">Lifestyle</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label={<Text style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600 }}>Product Image</Text>}>
                <Dragger name="image" accept="image/*" multiple={false} showUploadList={false}
                  customRequest={handleCustomUpload}
                  style={{ background: '#0f172a', border: '1.5px dashed #334155', borderRadius: 10 }}>
                  {uploading ? (
                    <div style={{ padding: '20px 0' }}>
                      <Spin indicator={<LoadingOutlined style={{ fontSize: 30, color: '#6366f1' }} spin />} />
                      <p style={{ color: '#94a3b8', marginTop: 12 }}>Uploading image…</p>
                    </div>
                  ) : imageUrl ? (
                    <div style={{ padding: '12px 0' }}>
                      <img src={imageUrl} alt="preview" style={{ height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #334155' }} />
                      <p style={{ color: '#10b981', marginTop: 8, fontSize: 13 }}>✓ Image ready — click or drag to replace</p>
                    </div>
                  ) : (
                    <div style={{ padding: '24px 0' }}>
                      <InboxOutlined style={{ fontSize: 36, color: '#6366f1' }} />
                      <p style={{ color: '#94a3b8', marginTop: 10, fontSize: 14 }}>Click or drag image here to upload</p>
                      <p style={{ color: '#475569', fontSize: 12 }}>PNG, JPG, WEBP supported</p>
                    </div>
                  )}
                </Dragger>
              </Form.Item>
            </Col>
          </Row>
          <Button type="primary" htmlType="submit" size="large" loading={submitting} icon={<PlusCircleOutlined />}
            style={{
              width: '100%', height: 48, borderRadius: 10, fontWeight: 700, fontSize: 15,
              background: 'linear-gradient(135deg, #6366f1, #818cf8)', border: 'none',
              boxShadow: '0 4px 20px rgba(99,102,241,0.4)', letterSpacing: '0.3px'
            }}>
            Publish Product to Store 🚀
          </Button>
        </Form>
      </Card>
    </div>
  );

  if (!user || user.isAdmin !== true) return null;

  // ── Tab Items ─────────────────────────────────────────────────────────────
  const tabItems = [
    {
      key: 'add-product',
      label: <Space><PlusCircleOutlined />Add Product</Space>,
      children: <AddProductTab />,
    },
    {
      key: 'view-orders',
      label: (
        <Space>
          <ShoppingCartOutlined />
          Customer Orders
          <Badge count={allOrders.length} style={{ backgroundColor: '#6366f1', fontSize: 10, fontWeight: 700 }} overflowCount={999} />
        </Space>
      ),
      children: (
        <Table
          dataSource={allOrders.map((o) => ({ ...o, key: o._id }))}
          columns={ordersColumns}
          loading={loadingData}
          pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '16', '32'] }}
          locale={{ emptyText: <Text style={{ color: '#64748b' }}>No orders found in the system.</Text> }}
          style={{ borderRadius: 12, overflow: 'hidden' }}
          scroll={{ x: 800 }}
        />
      ),
    },
    {
      key: 'view-stock',
      label: <Space><StockOutlined />Live Inventory</Space>,
      children: (
        <>
          {/* Low Stock CSS pulse animation */}
          <style>{`
            @keyframes lowStockPulse {
              0%, 100% { opacity: 1; }
              50%       { opacity: 0.55; }
            }
          `}</style>
          <Table
            dataSource={allProducts.map((p) => ({ ...p, key: p._id }))}
            columns={inventoryColumns}
            loading={loadingData}
            pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '16', '32'] }}
            locale={{ emptyText: <Text style={{ color: '#64748b' }}>No products in inventory.</Text> }}
            style={{ borderRadius: 12, overflow: 'hidden' }}
            scroll={{ x: 600 }}
          />
        </>
      ),
    },
    {
      key: 'view-users',
      label: (
        <Space>
          <UserOutlined />
          Registered Users
          <Badge count={allUsers.length} style={{ backgroundColor: '#10b981', fontSize: 10, fontWeight: 700 }} overflowCount={999} />
        </Space>
      ),
      children: (
        <Table
          dataSource={allUsers.map((u) => ({ ...u, key: u._id }))}
          columns={usersColumns}
          loading={loadingData}
          pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: ['8', '16', '32'] }}
          locale={{ emptyText: <Text style={{ color: '#64748b' }}>No registered users found.</Text> }}
          style={{ borderRadius: 12, overflow: 'hidden' }}
          scroll={{ x: 700 }}
        />
      ),
    },
  ];

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <ConfigProvider
      theme={{
        algorithm: darkAlgorithm,
        token: DARK_TOKEN,
        components: {
          Tabs: { itemColor: '#64748b', itemSelectedColor: '#6366f1', inkBarColor: '#6366f1', itemHoverColor: '#94a3b8' },
          Table: { headerBg: '#0f172a', headerColor: '#94a3b8', rowHoverBg: 'rgba(99,102,241,0.06)', borderColor: '#1e293b', colorBgContainer: '#1e293b' },
          Button: { primaryColor: '#fff' },
          Input: { colorBgContainer: '#0f172a', colorText: '#f1f5f9', colorBorder: '#334155' },
          InputNumber: { colorBgContainer: '#0f172a', colorText: '#f1f5f9', colorBorder: '#334155' },
          Select: { colorBgContainer: '#0f172a', colorText: '#f1f5f9', colorBorder: '#334155', colorBgElevated: '#1e293b' },
          Card: { colorBgContainer: '#1e293b' },
          Popconfirm: { colorBgElevated: '#1e293b' },
        },
      }}
    >
      <Layout style={{ minHeight: '100vh', background: '#0f172a', fontFamily: "'Inter','Segoe UI',system-ui,sans-serif" }}>
        <Content style={{ padding: '32px 5%', maxWidth: 1200, margin: '0 auto', width: '100%' }}>

          {/* ── Profile Header Card ──────────────────────────────────── */}
          <Card
            style={{
              background: 'linear-gradient(135deg, #1e293b 40%, #0f1f3d)',
              border: '1px solid #334155',
              borderRadius: 18,
              marginBottom: 28,
              boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
              overflow: 'hidden',
              position: 'relative',
            }}
            bodyStyle={{ padding: '28px 32px' }}
          >
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <Avatar size={68} style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)', fontSize: 28, fontWeight: 800, flexShrink: 0, boxShadow: '0 0 0 4px rgba(99,102,241,0.25)' }}>
                {user.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <Title level={4} style={{ margin: 0, color: '#f1f5f9', fontWeight: 800 }}>{user.name}</Title>
                  <Tag icon={<CrownOutlined />} style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)', color: '#f59e0b', borderRadius: 6, fontWeight: 700, fontSize: 12 }}>Admin</Tag>
                  <Badge status="processing" text={<Text style={{ color: '#10b981', fontSize: 12, fontWeight: 600 }}>System Active</Text>} />
                </div>
                <Text style={{ color: '#94a3b8', fontSize: 13, marginTop: 4, display: 'block' }}>✉️&nbsp;{user.email}</Text>
              </div>
              <Tooltip title="Refresh all data">
                <Button icon={<ReloadOutlined />} onClick={fetchAdminData} loading={loadingData}
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)', color: '#818cf8', borderRadius: 9 }}>
                  Refresh
                </Button>
              </Tooltip>
            </div>

            {/* ── Stats row (Revenue REMOVED) ─────────────────────── */}
            <Divider style={{ borderColor: '#334155', margin: '20px 0 16px' }} />
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <StatCard icon={<ShoppingCartOutlined />} label="Total Orders" value={allOrders.length} color="#6366f1" />
              <StatCard icon={<AppstoreOutlined />} label="Products" value={allProducts.length} color="#10b981" />
              <StatCard icon={<TeamOutlined />} label="Registered Users" value={allUsers.length} color="#38bdf8" />
            </div>
          </Card>

          {/* ── Tabs Card ────────────────────────────────────────── */}
          <Card
            style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 18, boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
            bodyStyle={{ padding: '0 0 28px 0' }}
          >
            <Spin spinning={loadingData} indicator={<LoadingOutlined style={{ fontSize: 28, color: '#6366f1' }} spin />}
              tip={<span style={{ color: '#94a3b8', fontSize: 13 }}>Loading panel data…</span>}>
              <Tabs
                activeKey={activeTab}
                onChange={(key) => { setActiveTab(key); if (key !== 'add-product') fetchAdminData(); }}
                items={tabItems}
                size="large"
                tabBarStyle={{ padding: '0 28px', borderBottom: '1px solid #334155', marginBottom: 24 }}
                tabBarGutter={8}
                animated={{ inkBar: true, tabPane: true }}
              />
            </Spin>
          </Card>

        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default AdminDashboard;