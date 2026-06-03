import { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import {
  Table,
  Button,
  Tag,
  Typography,
  Space,
  Tooltip,
  Avatar,
  Skeleton,
  Empty,
  Card,
  Timeline,
} from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CarOutlined,
  GiftOutlined,
  CloseCircleOutlined,
  InboxOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;

const STATUS_CONFIG = {
  Received: { color: 'success', icon: <CheckCircleOutlined />, label: 'Received' },
  Processing: { color: 'warning', icon: <ClockCircleOutlined />, label: 'Processing' },
  Shipped: { color: 'processing', icon: <CarOutlined />, label: 'Shipped' },
  Delivered: { color: 'default', icon: <GiftOutlined />, label: 'Delivered' },
  Cancelled: { color: 'error', icon: <CloseCircleOutlined />, label: 'Cancelled' },
};

function getOrderTimelineItems(status) {
  const statusLevels = {
    Pending: 0,
    Processing: 1,
    Shipped: 2,
    Delivered: 3,
    Received: 4,
  };
  const currentLevel = statusLevels[status] ?? 0;

  const steps = [
    { title: 'Order Placed', desc: 'Your order has been recorded and verified by our system' },
    { title: 'Order Packed', desc: 'Warehouse merchants are picking and packing your item shipment' },
    { title: 'Out for Delivery', desc: 'Parcel has been dispatched to courier delivery partners' },
    { title: 'Delivered', desc: 'Shipment has arrived at destination shipping address' },
  ];

  return steps.map((step, idx) => {
    let color = 'gray';
    let dot = null;

    if (idx < currentLevel) {
      color = 'green';
      dot = <CheckCircleOutlined style={{ fontSize: 15, color: '#10b981' }} />;
    } else if (idx === currentLevel) {
      color = 'blue';
      dot = <ClockCircleOutlined style={{ fontSize: 15, color: '#38bdf8' }} />;
    } else {
      color = 'gray';
    }

    if (currentLevel >= 4 && idx === 3) {
      color = 'green';
      dot = <CheckCircleOutlined style={{ fontSize: 15, color: '#10b981' }} />;
    }

    return {
      color: color === 'green' ? 'green' : color === 'blue' ? 'blue' : 'gray',
      dot,
      children: (
        <div style={{ paddingBottom: 6 }}>
          <Text strong style={{ display: 'block', fontSize: 13, color: color === 'gray' ? '#94a3b8' : '#1e293b' }}>
            {step.title}
          </Text>
          <Text style={{ fontSize: 11, color: color === 'gray' ? '#cbd5e1' : '#64748b' }}>
            {step.desc}
          </Text>
        </div>
      ),
    };
  });
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const { user } = useContext(AppContext);

  useEffect(() => {
    const currentUserId = user?._id || user?.id;
    if (currentUserId) {
      fetch(`http://localhost:5000/api/orders/user/${currentUserId}`)
        .then(async res => {
          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(`Server error: ${res.status}`);
          }
          return res.json();
        })
        .then(data => {
          if (data.success) setOrders(data.orders);
          setLoading(false);
        })
        .catch(err => {
          toast.error(`Failed to load orders: ${err.message}`);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleMarkAsReceived = async (orderId) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/received`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Order marked as Received! 🎉');
        setOrders(orders.map(o => o._id === orderId ? { ...o, status: 'Received' } : o));
      }
    } catch {
      toast.error('Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  // ── Table columns ──────────────────────────────────────────────────────────
  const columns = [
    {
      title: 'Order ID',
      dataIndex: '_id',
      key: '_id',
      width: 130,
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
      render: (items) => (
        <Space size={-6} style={{ flexWrap: 'wrap' }}>
          {items?.slice(0, 3).map((item, idx) => (
            <Tooltip key={idx} title={`${item.name} ×${item.quantity}`}>
              <Avatar
                src={item.image}
                size={36}
                shape="square"
                style={{ borderRadius: 8, border: '2px solid #fff', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', cursor: 'default' }}
              />
            </Tooltip>
          ))}
          {items?.length > 3 && (
            <Avatar
              size={36}
              shape="square"
              style={{ borderRadius: 8, background: '#f1f5f9', color: '#64748b', fontSize: 12, fontWeight: 700, border: '2px solid #fff' }}
            >
              +{items.length - 3}
            </Avatar>
          )}
          <Text style={{ fontSize: 13, color: '#64748b', marginLeft: 8, alignSelf: 'center' }}>
            {items?.length} item{items?.length !== 1 ? 's' : ''}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Total',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      sorter: (a, b) => (a.totalAmount || 0) - (b.totalAmount || 0),
      render: (amt) => (
        <Text style={{ fontWeight: 700, color: '#10b981', fontSize: 15 }}>
          Rs. {(amt || 0).toLocaleString()}
        </Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filters: Object.keys(STATUS_CONFIG).map(s => ({ text: s, value: s })),
      onFilter: (val, rec) => rec.status === val,
      render: (status) => {
        const cfg = STATUS_CONFIG[status] || { color: 'default', icon: null, label: status };
        return (
          <Tag
            icon={cfg.icon}
            color={cfg.color}
            style={{ borderRadius: 20, fontWeight: 700, fontSize: 12, padding: '4px 12px' }}
          >
            {cfg.label}
          </Tag>
        );
      },
    },
    {
      title: 'Action',
      key: 'action',
      width: 160,
      render: (_, record) =>
        record.status === 'Received' ? (
          <Tag
            icon={<CheckCircleOutlined />}
            color="success"
            style={{ borderRadius: 8, fontWeight: 600, fontSize: 12 }}
          >
            Confirmed
          </Tag>
        ) : (
          <Button
            type="primary"
            size="small"
            icon={<CheckCircleOutlined />}
            loading={updatingId === record._id}
            onClick={() => handleMarkAsReceived(record._id)}
            style={{
              background: 'linear-gradient(135deg,#6366f1,#818cf8)',
              border: 'none',
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Mark Received
          </Button>
        ),
    },
  ];

  return (
    <div style={{ padding: '40px 5%', maxWidth: 1100, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: 'linear-gradient(135deg,#6366f1,#818cf8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(99,102,241,0.35)',
          }}
        >
          <InboxOutlined style={{ fontSize: 22, color: '#fff' }} />
        </div>
        <div>
          <Title level={3} style={{ margin: 0, fontWeight: 800, color: '#0f172a' }}>
            My Orders
          </Title>
          <Text style={{ color: '#94a3b8', fontSize: 14 }}>
            {!loading ? `${orders.length} order${orders.length !== 1 ? 's' : ''} found` : 'Loading…'}
          </Text>
        </div>
      </div>

      {loading ? (
        // ── Skeleton loading ──────────────────────────────────────────────
        <Card style={{ borderRadius: 16 }} bodyStyle={{ padding: 0 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} style={{ padding: '20px 24px', borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none' }}>
              <Skeleton active paragraph={{ rows: 2 }} avatar />
            </div>
          ))}
        </Card>
      ) : orders.length === 0 ? (
        // ── Empty state ───────────────────────────────────────────────────
        <Card style={{ borderRadius: 16, border: '1px solid #f1f5f9' }} bodyStyle={{ padding: '60px 24px' }}>
          <Empty
            description={
              <Text style={{ color: '#94a3b8', fontSize: 15 }}>
                You haven't placed any orders yet.
              </Text>
            }
          >
            <Button
              type="primary"
              style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', border: 'none', borderRadius: 10, fontWeight: 700 }}
              href="/"
            >
              Start Shopping
            </Button>
          </Empty>
        </Card>
      ) : (
        // ── Orders Table ──────────────────────────────────────────────────
        <Table
          dataSource={orders.map(o => ({ ...o, key: o._id }))}
          columns={columns}
          expandable={{
            expandedRowRender: record => (
              <div style={{ padding: '16px 24px', backgroundColor: '#f8fafc', borderRadius: 12, border: '1px solid #f1f5f9' }}>
                <Title level={5} style={{ margin: '0 0 16px', color: '#0f172a', fontWeight: 700, fontSize: 14 }}>
                  📍 Dynamic Order Fulfillment Tracker (AliExpress Style)
                </Title>
                <div style={{ maxWidth: 500, paddingLeft: 12 }}>
                  <Timeline
                    mode="left"
                    items={getOrderTimelineItems(record.status)}
                  />
                </div>
              </div>
            ),
            rowExpandable: record => record.status !== 'Cancelled',
          }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ['5', '10', '20'],
            showTotal: (total) => `${total} orders`,
          }}
          style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
          scroll={{ x: 700 }}
          locale={{ emptyText: 'No orders found.' }}
        />
      )}
    </div>
  );
}

export default MyOrders;