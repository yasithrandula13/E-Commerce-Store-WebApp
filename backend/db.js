const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'database.json');
let isMongoConnected = false;

// ── Mongoose Schemas & Models ──────────────────────────────────────────────
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
}, { timestamps: true });

const reviewSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
  likes: { type: [String], default: [] },
  replies: [{
    userId: { type: String, required: true },
    name: { type: String, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  countInStock: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  reviews: [reviewSchema]
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [{
    productId: { type: String, required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    image: { type: String }
  }],
  totalAmount: { type: Number, required: true },
  shippingAddress: { type: String, required: true },
  phone: { type: String, required: true },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

let User, Product, Order;

try {
  User = mongoose.model('User', userSchema);
  Product = mongoose.model('Product', productSchema);
  Order = mongoose.model('Order', orderSchema);
} catch (err) {
  User = mongoose.model('User');
  Product = mongoose.model('Product');
  Order = mongoose.model('Order');
}

// ── Initial Mock Seed Data ──────────────────────────────────────────────────
const getInitialSeedData = () => {
  const salt = bcrypt.genSaltSync(10);
  const adminPassword = bcrypt.hashSync('adminpassword', salt);
  const customerPassword = bcrypt.hashSync('customerpassword', salt);

  return {
    users: [
      {
        _id: '6a1acb974f3793e28c22f601',
        name: 'Admin User',
        email: 'admin@luxestore.com',
        password: adminPassword,
        isAdmin: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f602',
        name: 'Jane Doe',
        email: 'customer@luxestore.com',
        password: customerPassword,
        isAdmin: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ],
    products: [
      {
        _id: '6a1acb974f3793e28c22f001',
        name: 'Premium Noise-Cancelling Headphones',
        description: 'Experience pure sound quality with our premium active noise-cancelling headphones. Featuring comfortable over-ear design, 30-hour battery life, and high-fidelity drivers.',
        price: 45000,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
        category: 'Electronics',
        countInStock: 5,
        rating: 4.5,
        numReviews: 2,
        reviews: [
          {
            _id: '6a1acb974f3793e28c22e001',
            userId: '6a1acb974f3793e28c22f602',
            name: 'Alice Smith',
            rating: 5,
            comment: 'Absolutely amazing sound! Best headphones I\'ve ever owned.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          },
          {
            _id: '6a1acb974f3793e28c22e002',
            userId: '6a1acb974f3793e28c22f602',
            name: 'Bob Johnson',
            rating: 4,
            comment: 'Very comfortable but a bit heavy.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f002',
        name: 'Minimalist Leather Wallet',
        description: 'Handcrafted from premium full-grain leather, this slim wallet features RFID protection, multiple card slots, and a secure cash pocket.',
        price: 6500,
        image: 'https://images.unsplash.com/photo-1627124718185-60f1b4daebd6?w=600&q=80',
        category: 'Lifestyle',
        countInStock: 15,
        rating: 5,
        numReviews: 1,
        reviews: [
          {
            _id: '6a1acb974f3793e28c22e003',
            userId: '6a1acb974f3793e28c22f602',
            name: 'Charlie Brown',
            rating: 5,
            comment: 'Gorgeous leather smell, very slim and fits all my cards.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f003',
        name: 'Classic Denim Jacket',
        description: 'A timeless wardrobe staple. Made from durable 100% cotton denim, featuring a relaxed fit, silver button closures, and dual chest pockets.',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80',
        category: 'Fashion',
        countInStock: 8,
        rating: 4,
        numReviews: 1,
        reviews: [
          {
            _id: '6a1acb974f3793e28c22e004',
            userId: '6a1acb974f3793e28c22f602',
            name: 'David Miller',
            rating: 4,
            comment: 'Nice jacket, runs slightly large but fits well with a hoodie.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f004',
        name: 'Mechanical Gaming Keyboard',
        description: 'Enhance your gaming setup with this responsive mechanical keyboard. Featuring customizable RGB lighting, durable blue switches, and a sleek brushed aluminum top frame.',
        price: 18500,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
        category: 'Electronics',
        countInStock: 3,
        rating: 5,
        numReviews: 1,
        reviews: [
          {
            _id: '6a1acb974f3793e28c22e005',
            userId: '6a1acb974f3793e28c22f602',
            name: 'Emma Watson',
            rating: 5,
            comment: 'The clicky feedback is so satisfying! RGB customization is wonderful.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f005',
        name: 'Ergonomic Office Chair',
        description: 'Work in absolute comfort. Features a breathable mesh back, adjustable lumbar support, 3D armrests, and a sturdy nylon wheelbase.',
        price: 35000,
        image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&q=80',
        category: 'Lifestyle',
        countInStock: 2,
        rating: 4.5,
        numReviews: 1,
        reviews: [
          {
            _id: '6a1acb974f3793e28c22e006',
            userId: '6a1acb974f3793e28c22f602',
            name: 'Frank Castle',
            rating: 4.5,
            comment: 'Great lumbar support for long coding sessions.',
            likes: [],
            replies: [],
            createdAt: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '6a1acb974f3793e28c22f006',
        name: 'Summer Floral Dress',
        description: 'Lightweight and breezy dress, perfect for summer outings. Features a vibrant floral print, adjustable wrap design, and a comfortable v-neckline.',
        price: 8500,
        image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
        category: 'Fashion',
        countInStock: 12,
        rating: 0,
        numReviews: 0,
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ],
    orders: []
  };
};

// ── JSON Local Database Methods ─────────────────────────────────────────────
const readLocalDB = () => {
  if (!fs.existsSync(dbPath)) {
    const initialData = getInitialSeedData();
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  try {
    const raw = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading JSON DB, resetting to defaults:', err);
    const initialData = getInitialSeedData();
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
    return initialData;
  }
};

const writeLocalDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Generate 24-character hex ID (similar to MongoDB ObjectId)
const generateId = () => {
  return Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
};

const seedUsersIfMissing = async () => {
  const seed = getInitialSeedData();
  try {
    if (isMongoConnected) {
      for (const seedUser of seed.users) {
        const exists = await User.findOne({ email: seedUser.email });
        if (!exists) {
          console.log(`Seeding missing user: ${seedUser.email}`);
          await User.create(seedUser);
        }
      }
    } else {
      const db = readLocalDB();
      let updated = false;
      for (const seedUser of seed.users) {
        const exists = db.users.find(u => u.email.toLowerCase() === seedUser.email.toLowerCase());
        if (!exists) {
          console.log(`Seeding missing user locally: ${seedUser.email}`);
          db.users.push(seedUser);
          updated = true;
        }
      }
      if (updated) writeLocalDB(db);
    }
  } catch (err) {
    console.error('Error seeding missing users:', err);
  }
};

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.log('ℹ️ No MONGO_URI in environment. Using JSON Database.');
    readLocalDB(); // initialize it
    await seedUsersIfMissing();
    return;
  }
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2000
    });
    isMongoConnected = true;
    console.log('✅ MongoDB Connected successfully!');
    
    // Seed MongoDB if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding MongoDB with initial data...');
      const seed = getInitialSeedData();
      await User.insertMany(seed.users);
      await Product.insertMany(seed.products);
      console.log('✅ Seeding completed!');
    } else {
      await seedUsersIfMissing();
    }
  } catch (err) {
    console.log('⚠️ MongoDB connection failed. Falling back to local JSON database.');
    isMongoConnected = false;
    readLocalDB(); // initialize it
    await seedUsersIfMissing();
  }
};

// USERS
const findUserByEmail = async (email) => {
  if (isMongoConnected) {
    return await User.findOne({ email });
  } else {
    const db = readLocalDB();
    return db.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }
};

const createUser = async (userData) => {
  if (isMongoConnected) {
    const user = new User(userData);
    return await user.save();
  } else {
    const db = readLocalDB();
    const newUser = {
      _id: generateId(),
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.users.push(newUser);
    writeLocalDB(db);
    return newUser;
  }
};

const findUsers = async () => {
  if (isMongoConnected) {
    return await User.find({});
  } else {
    const db = readLocalDB();
    return db.users;
  }
};

const deleteUserById = async (id) => {
  if (isMongoConnected) {
    return await User.findByIdAndDelete(id);
  } else {
    const db = readLocalDB();
    const initialLength = db.users.length;
    db.users = db.users.filter(u => u._id !== id);
    writeLocalDB(db);
    return db.users.length < initialLength;
  }
};

// PRODUCTS
const findProducts = async () => {
  if (isMongoConnected) {
    return await Product.find({});
  } else {
    const db = readLocalDB();
    return db.products;
  }
};

const findProductById = async (id) => {
  if (isMongoConnected) {
    return await Product.findById(id);
  } else {
    const db = readLocalDB();
    return db.products.find(p => p._id === id) || null;
  }
};

const createProduct = async (productData) => {
  if (isMongoConnected) {
    const product = new Product(productData);
    return await product.save();
  } else {
    const db = readLocalDB();
    const newProduct = {
      _id: generateId(),
      ...productData,
      rating: 0,
      numReviews: 0,
      reviews: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.products.push(newProduct);
    writeLocalDB(db);
    return newProduct;
  }
};

// REVIEWS
const createProductReview = async (productId, reviewData) => {
  if (isMongoConnected) {
    const product = await Product.findById(productId);
    if (!product) return null;
    
    const review = {
      userId: reviewData.userId,
      name: reviewData.name,
      rating: Number(reviewData.rating),
      comment: reviewData.comment,
      likes: [],
      replies: []
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    await product.save();
    return { success: true };
  } else {
    const db = readLocalDB();
    const product = db.products.find(p => p._id === productId);
    if (!product) return null;

    const newReview = {
      _id: generateId(),
      userId: reviewData.userId,
      name: reviewData.name,
      rating: Number(reviewData.rating),
      comment: reviewData.comment,
      likes: [],
      replies: [],
      createdAt: new Date().toISOString()
    };

    product.reviews.push(newReview);
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    writeLocalDB(db);
    return { success: true };
  }
};

const likeProductReview = async (productId, reviewId, userId) => {
  if (isMongoConnected) {
    const product = await Product.findById(productId);
    if (!product) return null;
    
    const review = product.reviews.id(reviewId);
    if (!review) return null;

    const alreadyLiked = review.likes.includes(userId);
    if (alreadyLiked) {
      review.likes = review.likes.filter(id => id !== userId);
    } else {
      review.likes.push(userId);
    }

    await product.save();
    return { success: true };
  } else {
    const db = readLocalDB();
    const product = db.products.find(p => p._id === productId);
    if (!product) return null;

    const review = product.reviews.find(r => r._id === reviewId);
    if (!review) return null;

    if (!review.likes) review.likes = [];
    const alreadyLiked = review.likes.includes(userId);
    if (alreadyLiked) {
      review.likes = review.likes.filter(id => id !== userId);
    } else {
      review.likes.push(userId);
    }

    writeLocalDB(db);
    return { success: true };
  }
};

const replyProductReview = async (productId, reviewId, replyData) => {
  if (isMongoConnected) {
    const product = await Product.findById(productId);
    if (!product) return null;
    
    const review = product.reviews.id(reviewId);
    if (!review) return null;

    review.replies.push({
      userId: replyData.userId,
      name: replyData.name,
      comment: replyData.comment
    });

    await product.save();
    return { success: true };
  } else {
    const db = readLocalDB();
    const product = db.products.find(p => p._id === productId);
    if (!product) return null;

    const review = product.reviews.find(r => r._id === reviewId);
    if (!review) return null;

    if (!review.replies) review.replies = [];
    review.replies.push({
      _id: generateId(),
      userId: replyData.userId,
      name: replyData.name,
      comment: replyData.comment,
      createdAt: new Date().toISOString()
    });

    writeLocalDB(db);
    return { success: true };
  }
};

// ORDERS
const createOrder = async (orderData) => {
  if (isMongoConnected) {
    // Decrement countInStock for products
    for (const item of orderData.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { countInStock: -item.quantity }
      });
    }

    const order = new Order({
      userId: orderData.userId,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      shippingAddress: orderData.shippingAddress,
      phone: orderData.phone,
      status: 'Pending'
    });
    return await order.save();
  } else {
    const db = readLocalDB();
    
    // Decrement stock in fallback db
    for (const item of orderData.items) {
      const prod = db.products.find(p => p._id === item.productId);
      if (prod) {
        prod.countInStock = Math.max(0, prod.countInStock - item.quantity);
      }
    }

    const newOrder = {
      _id: generateId(),
      userId: orderData.userId,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      shippingAddress: orderData.shippingAddress,
      phone: orderData.phone,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.orders.push(newOrder);
    writeLocalDB(db);
    return newOrder;
  }
};

const findOrdersByUserId = async (userId) => {
  if (isMongoConnected) {
    return await Order.find({ userId }).sort({ createdAt: -1 });
  } else {
    const db = readLocalDB();
    return db.orders
      .filter(o => o.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

const findOrders = async () => {
  if (isMongoConnected) {
    return await Order.find({}).sort({ createdAt: -1 });
  } else {
    const db = readLocalDB();
    return db.orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

const updateOrderStatus = async (orderId, status) => {
  if (isMongoConnected) {
    return await Order.findByIdAndUpdate(orderId, { status }, { new: true });
  } else {
    const db = readLocalDB();
    const order = db.orders.find(o => o._id === orderId);
    if (!order) return null;
    order.status = status;
    order.updatedAt = new Date().toISOString();
    writeLocalDB(db);
    return order;
  }
};

module.exports = {
  connectDB,
  findUserByEmail,
  createUser,
  findUsers,
  deleteUserById,
  findProducts,
  findProductById,
  createProduct,
  createProductReview,
  likeProductReview,
  replyProductReview,
  createOrder,
  findOrdersByUserId,
  findOrders,
  updateOrderStatus
};
