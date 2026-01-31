const express = require('express');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');
const seed = require('../seed');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = {};

    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { brand: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    if (req.query.category) {
      query.category = { $regex: req.query.category, $options: 'i' };
    }

    let sortOptions = { createdAt: -1 };

    if (req.query.sort) {
      switch (req.query.sort) {
        case 'newest':
          sortOptions = { createdAt: -1 };
          break;
        case 'price-low-to-high':
          sortOptions = { price: 1 };
          break;
        case 'price-high-to-low':
          sortOptions = { price: -1 };
          break;
        default:
          sortOptions = { createdAt: -1 };
      }
    }

    const products = await Product.find(query)
      .skip(skip)
      .limit(limit)
      .sort(sortOptions);

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalProducts: total
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Server error while fetching products' });
  }
});

router.post('/seed', auth, async (req, res) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(seed);
    res.json({ message: 'Sample products seeded successfully', count: seed.length });
  } catch (error) {
    console.error('Seed products error:', error);
    res.status(500).json({ message: 'Server error while seeding products' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ message: 'Server error while fetching product' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;