require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure upload folder exists
const uploadFolder = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadFolder));

// Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ── Multer Storage Configuration ─────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Images only (jpeg, jpg, png, webp)'));
    }
  }
});

// ── Routes ──────────────────────────────────────────────────────────────────

// 1. IMAGE UPLOAD
app.post('/api/products/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const imagePath = `http://localhost:${PORT}/uploads/${req.file.filename}`;
  res.json({ success: true, imagePath });
});

// 2. USER AUTHENTICATION
app.post('/api/users/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await db.findUserByEmail(email);
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await db.createUser({
      name,
      email,
      password: hashedPassword,
      isAdmin: false
    });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '30d' });

    res.status(201).json({
      success: true,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        isAdmin: newUser.isAdmin
      },
      token
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/users/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await db.findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '30d' });

    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin
      },
      token
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. ADMIN USER MODERATION
const getUsersHandler = async (req, res) => {
  try {
    const users = await db.findUsers();
    // Remove password hash from response
    const sanitizedUsers = users.map(u => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      isAdmin: u.isAdmin,
      createdAt: u.createdAt
    }));
    res.json({ success: true, users: sanitizedUsers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

app.get('/api/users/all', getUsersHandler);
app.get('/api/user/all', getUsersHandler);

const deleteUserHandler = async (req, res) => {
  try {
    const deleted = await db.deleteUserById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

app.delete('/api/users/:id', deleteUserHandler);
app.delete('/api/user/:id', deleteUserHandler);

// 4. PRODUCT CATALOG
app.get('/api/products', async (req, res) => {
  try {
    const products = await db.findProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await db.findProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  const { name, description, price, image, category, countInStock } = req.body;
  try {
    const product = await db.createProduct({
      name,
      description,
      price: Number(price),
      image,
      category,
      countInStock: Number(countInStock)
    });
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 5. PRODUCT REVIEWS
app.post('/api/products/:id/reviews', async (req, res) => {
  const { rating, comment, name, userId } = req.body;
  try {
    const result = await db.createProductReview(req.params.id, {
      userId,
      name,
      rating: Number(rating),
      comment
    });
    if (!result) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/products/:id/reviews/:reviewId/like', async (req, res) => {
  const { userId } = req.body;
  try {
    const result = await db.likeProductReview(req.params.id, req.params.reviewId, userId);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Product or Review not found' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/products/:id/reviews/:reviewId/reply', async (req, res) => {
  const { userId, name, comment } = req.body;
  try {
    const result = await db.replyProductReview(req.params.id, req.params.reviewId, {
      userId,
      name,
      comment
    });
    if (!result) {
      return res.status(404).json({ success: false, message: 'Product or Review not found' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 6. ORDERS MANAGEMENT
app.post('/api/orders/place', async (req, res) => {
  const { userId, items, totalAmount, shippingAddress, phone } = req.body;
  try {
    const order = await db.createOrder({
      userId,
      items,
      totalAmount: Number(totalAmount),
      shippingAddress,
      phone
    });
    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const orders = await db.findOrdersByUserId(req.params.userId);
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const getOrdersHandler = async (req, res) => {
  try {
    const orders = await db.findOrders();
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

app.get('/api/orders/all', getOrdersHandler);
app.get('/api/orders', getOrdersHandler);

app.put('/api/orders/:orderId/received', async (req, res) => {
  try {
    const order = await db.updateOrderStatus(req.params.orderId, 'Received');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start Server & Connect Database
db.connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
});
