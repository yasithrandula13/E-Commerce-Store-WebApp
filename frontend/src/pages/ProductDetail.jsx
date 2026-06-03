import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import {
  Row,
  Col,
  Card,
  Button,
  Tag,
  Typography,
  Rate,
  InputNumber,
  Spin,
  Divider,
  Avatar,
  Form,
  Input,
  Space,
  Result,
  Tooltip,
  Badge,
} from 'antd';
import {
  ShoppingCartOutlined,
  ArrowLeftOutlined,
  LikeOutlined,
  LikeFilled,
  MessageOutlined,
  StarFilled,
  CheckCircleOutlined,
  CloseCircleOutlined,
  LoadingOutlined,
  UserOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const CATEGORY_COLORS = {
  Electronics: { color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  Fashion:     { color: '#ec4899', bg: 'rgba(236,72,153,0.1)'  },
  Lifestyle:   { color: '#10b981', bg: 'rgba(16,185,129,0.1)'  },
};

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, user } = useContext(AppContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);

  // Reply state
  const [activeReplyBox, setActiveReplyBox] = useState(null);
  const [replyComment, setReplyComment] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  const [reviewForm] = Form.useForm();
  const [replyForm] = Form.useForm();

  const fetchProduct = () => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => res.json())
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchProduct(); }, [id]);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    await new Promise(r => setTimeout(r, 600));
    for (let i = 0; i < quantity; i++) addToCart(product);
    toast.success(`${product.name} ×${quantity} added to cart! 🛒`);
    setAddingToCart(false);
  };

  const handleReviewSubmit = async (values) => {
    setSubmitLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment: values.comment, name: user.name, userId: user._id || user.id }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Review added! ⭐');
        reviewForm.resetFields();
        setRating(5);
        fetchProduct();
      } else {
        toast.error(data.message || 'Failed to add review');
      }
    } catch { toast.error('Server error'); }
    finally { setSubmitLoading(false); }
  };

  const handleLikeReview = async (reviewId) => {
    if (!user) return toast.warn('Please login to like reviews! 🔒');
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}/reviews/${reviewId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user._id || user.id }),
      });
      const data = await res.json();
      if (data.success) fetchProduct();
    } catch { toast.error('Error liking review'); }
  };

  const handleReplySubmit = async (values, reviewId) => {
    setReplyLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}/reviews/${reviewId}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user._id || user.id, name: user.name, comment: values.reply }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Reply added! 💬');
        replyForm.resetFields();
        setActiveReplyBox(null);
        fetchProduct();
      }
    } catch { toast.error('Error adding reply'); }
    finally { setReplyLoading(false); }
  };

  // ── Loading State ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <Spin indicator={<LoadingOutlined style={{ fontSize: 40, color: '#6366f1' }} spin />} />
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '60px 5%' }}>
        <Result
          status="404"
          title="Product Not Found"
          subTitle="This product may have been removed or doesn't exist."
          extra={<Button type="primary" onClick={() => navigate('/')}>Back to Shop</Button>}
        />
      </div>
    );
  }

  const inStock = product.countInStock > 0;
  const catStyle = CATEGORY_COLORS[product.category] || { color: '#64748b', bg: '#f1f5f9' };

  return (
    <div style={{ padding: '32px 5%', maxWidth: 1100, margin: '0 auto' }}>

      {/* Back button */}
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/')}
        style={{ color: '#64748b', fontWeight: 600, marginBottom: 24, paddingLeft: 0 }}
      >
        Back to Shop
      </Button>

      {/* ── Main Two-Column Layout ─────────────────────────────────────────── */}
      <Row gutter={[48, 32]}>
        {/* Left: Product Image */}
        <Col xs={24} md={12}>
          <Card
            style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid #f1f5f9', padding: 0 }}
            bodyStyle={{ padding: 0 }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: 420, objectFit: 'cover', display: 'block' }}
              onError={e => { e.target.src = 'https://via.placeholder.com/500x420?text=Product'; }}
            />
          </Card>
        </Col>

        {/* Right: Product Info */}
        <Col xs={24} md={12}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
            {/* Category tag */}
            <div style={{ marginBottom: 12 }}>
              <Tag
                style={{
                  background: catStyle.bg,
                  border: 'none',
                  color: catStyle.color,
                  fontWeight: 700,
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  borderRadius: 6,
                  padding: '4px 10px',
                }}
              >
                {product.category}
              </Tag>
            </div>

            {/* Product name */}
            <Title
              level={2}
              style={{ margin: '0 0 12px', color: '#0f172a', fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.2 }}
            >
              {product.name}
            </Title>

            {/* Rating row */}
            <Space size={10} align="center" style={{ marginBottom: 16 }}>
              <Rate
                disabled
                defaultValue={product.rating}
                allowHalf
                style={{ fontSize: 16, color: '#f59e0b' }}
              />
              <Text style={{ color: '#64748b', fontSize: 14 }}>
                <strong style={{ color: '#1e293b' }}>{product.rating?.toFixed(1)}</strong>
                &nbsp;({product.numReviews} review{product.numReviews !== 1 ? 's' : ''})
              </Text>
            </Space>

            {/* Stock status */}
            <div style={{ marginBottom: 20 }}>
              {inStock ? (
                <Tag
                  icon={<CheckCircleOutlined />}
                  color="success"
                  style={{ borderRadius: 8, padding: '4px 12px', fontSize: 13, fontWeight: 600 }}
                >
                  In Stock — {product.countInStock} available
                </Tag>
              ) : (
                <Tag
                  icon={<CloseCircleOutlined />}
                  color="error"
                  style={{ borderRadius: 8, padding: '4px 12px', fontSize: 13, fontWeight: 600 }}
                >
                  Out of Stock
                </Tag>
              )}
            </div>

            {/* Price */}
            <div style={{ marginBottom: 20 }}>
              <Text style={{ fontSize: 13, color: '#94a3b8', display: 'block', marginBottom: 4 }}>Price</Text>
              <Title level={2} style={{ margin: 0, color: '#10b981', fontWeight: 800, letterSpacing: '-0.5px' }}>
                Rs. {product.price?.toLocaleString()}
              </Title>
            </div>

            {/* Description */}
            <Paragraph style={{ color: '#475569', lineHeight: 1.7, fontSize: 14, marginBottom: 24 }}>
              {product.description}
            </Paragraph>

            <Divider style={{ margin: '0 0 20px' }} />

            {/* Quantity + Add to Cart */}
            {inStock && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                <div>
                  <Text style={{ color: '#64748b', fontSize: 13, display: 'block', marginBottom: 6, fontWeight: 600 }}>
                    Quantity
                  </Text>
                  <InputNumber
                    min={1}
                    max={product.countInStock}
                    value={quantity}
                    onChange={v => setQuantity(v || 1)}
                    size="large"
                    style={{ width: 100, borderRadius: 10 }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 180 }}>
                  <Text style={{ color: '#64748b', fontSize: 13, display: 'block', marginBottom: 6, fontWeight: 600 }}>
                    &nbsp;
                  </Text>
                  <Button
                    type="primary"
                    size="large"
                    block
                    icon={<ShoppingCartOutlined />}
                    loading={addingToCart}
                    onClick={handleAddToCart}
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
                    {addingToCart ? 'Adding…' : 'Add to Cart'}
                  </Button>
                </div>
              </div>
            )}

            {/* Line total hint */}
            {inStock && (
              <Text style={{ color: '#94a3b8', fontSize: 13 }}>
                Line total:{' '}
                <strong style={{ color: '#10b981' }}>
                  Rs. {(product.price * quantity).toLocaleString()}
                </strong>
              </Text>
            )}
          </div>
        </Col>
      </Row>

      {/* ── Reviews Section ────────────────────────────────────────────────── */}
      <Divider style={{ margin: '48px 0 32px' }}>
        <Text style={{ color: '#64748b', fontWeight: 700, fontSize: 14 }}>
          Customer Reviews ({product.reviews?.length || 0})
        </Text>
      </Divider>

      {/* Reviews list */}
      {product.reviews?.length === 0 ? (
        <Text style={{ color: '#94a3b8', display: 'block', textAlign: 'center', marginBottom: 32 }}>
          No reviews yet. Be the first to share your thoughts!
        </Text>
      ) : (
        <div style={{ marginBottom: 32 }}>
          {product.reviews.map(rev => {
            const isLiked = rev.likes?.includes(user?._id || user?.id);
            return (
              <Card
                key={rev._id}
                style={{
                  marginBottom: 16,
                  borderRadius: 14,
                  border: '1px solid #f1f5f9',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                }}
                bodyStyle={{ padding: '18px 22px' }}
              >
                {/* Review header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <Space align="center">
                    <Avatar
                      size={36}
                      style={{ background: 'linear-gradient(135deg,#6366f1,#818cf8)', fontWeight: 700 }}
                    >
                      {rev.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                    <div>
                      <Text strong style={{ color: '#1e293b', display: 'block', fontSize: 14 }}>
                        {rev.name}
                      </Text>
                      <Rate
                        disabled
                        defaultValue={rev.rating}
                        style={{ fontSize: 12, color: '#f59e0b' }}
                      />
                    </div>
                  </Space>
                </div>

                <Paragraph style={{ color: '#475569', fontSize: 14, marginBottom: 12, lineHeight: 1.6 }}>
                  {rev.comment}
                </Paragraph>

                {/* Action buttons */}
                <Space size={8}>
                  <Button
                    type="text"
                    size="small"
                    icon={isLiked ? <LikeFilled style={{ color: '#6366f1' }} /> : <LikeOutlined />}
                    onClick={() => handleLikeReview(rev._id)}
                    style={{ color: isLiked ? '#6366f1' : '#94a3b8', fontWeight: 600, fontSize: 13 }}
                  >
                    {isLiked ? 'Liked' : 'Like'} ({rev.likes?.length || 0})
                  </Button>
                  <Button
                    type="text"
                    size="small"
                    icon={<MessageOutlined />}
                    onClick={() => {
                      if (!user) return toast.warn('Please login to reply! 🔒');
                      setActiveReplyBox(activeReplyBox === rev._id ? null : rev._id);
                    }}
                    style={{ color: '#94a3b8', fontWeight: 600, fontSize: 13 }}
                  >
                    Reply ({rev.replies?.length || 0})
                  </Button>
                </Space>

                {/* Replies */}
                {rev.replies?.map(rep => (
                  <div
                    key={rep._id}
                    style={{
                      marginTop: 12,
                      marginLeft: 20,
                      padding: '10px 14px',
                      background: '#f8fafc',
                      borderRadius: 10,
                      borderLeft: '3px solid #e2e8f0',
                    }}
                  >
                    <Space align="center" style={{ marginBottom: 4 }}>
                      <Avatar size={22} icon={<UserOutlined />} style={{ background: '#e2e8f0', color: '#94a3b8' }} />
                      <Text strong style={{ fontSize: 12, color: '#1e293b' }}>{rep.name}</Text>
                      <Text style={{ fontSize: 11, color: '#94a3b8' }}>Reply</Text>
                    </Space>
                    <Text style={{ color: '#475569', fontSize: 13, display: 'block' }}>{rep.comment}</Text>
                  </div>
                ))}

                {/* Reply form */}
                {activeReplyBox === rev._id && (
                  <Form
                    form={replyForm}
                    onFinish={(v) => handleReplySubmit(v, rev._id)}
                    style={{ marginTop: 14, marginLeft: 20 }}
                  >
                    <Form.Item name="reply" rules={[{ required: true, message: 'Please write a reply' }]} style={{ marginBottom: 8 }}>
                      <Input placeholder="Write a public reply…" size="middle" />
                    </Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      size="small"
                      loading={replyLoading}
                      style={{ background: '#6366f1', border: 'none', borderRadius: 8 }}
                    >
                      Submit Reply
                    </Button>
                  </Form>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Write Review Form ──────────────────────────────────────────────── */}
      {user ? (
        <Card
          title={
            <Space>
              <StarFilled style={{ color: '#f59e0b' }} />
              <Text style={{ fontWeight: 700, fontSize: 16 }}>Write a Review</Text>
            </Space>
          }
          style={{ borderRadius: 16, border: '1px solid #e2e8f0' }}
          bodyStyle={{ padding: '20px 24px' }}
        >
          <Form
            form={reviewForm}
            layout="vertical"
            onFinish={handleReviewSubmit}
            requiredMark={false}
          >
            <Form.Item label={<Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>Your Rating</Text>}>
              <Rate
                value={rating}
                onChange={setRating}
                style={{ fontSize: 24, color: '#f59e0b' }}
              />
            </Form.Item>
            <Form.Item
              name="comment"
              label={<Text style={{ fontWeight: 600, color: '#374151', fontSize: 14 }}>Your Review</Text>}
              rules={[{ required: true, message: 'Please share your thoughts about this product' }]}
            >
              <TextArea rows={3} placeholder="Share your experience with this product…" />
            </Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={submitLoading}
              icon={<StarFilled />}
              style={{
                background: 'linear-gradient(135deg,#6366f1,#818cf8)',
                border: 'none',
                fontWeight: 700,
                borderRadius: 10,
              }}
            >
              Submit Review
            </Button>
          </Form>
        </Card>
      ) : (
        <Card style={{ borderRadius: 16, border: '1px solid #f1f5f9', textAlign: 'center' }} bodyStyle={{ padding: '28px' }}>
          <Text style={{ color: '#64748b', fontSize: 15 }}>
            Please{' '}
            <span
              onClick={() => navigate('/login')}
              style={{ color: '#6366f1', fontWeight: 700, cursor: 'pointer' }}
            >
              login
            </span>
            {' '}to write a product review.
          </Text>
        </Card>
      )}
    </div>
  );
}

export default ProductDetail;