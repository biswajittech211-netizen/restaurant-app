const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');
const { protect } = require('../middleware/auth');

// @route   GET /api/menu
// @desc    Get all menu items
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { maxPrice, minPrice } = req.query;
    let query = {};
    if (maxPrice || minPrice) {
      query.price = {};
      if (maxPrice) query.price.$lte = Number(maxPrice);
      if (minPrice) query.price.$gte = Number(minPrice);
    }
    const menuItems = await MenuItem.find(query);
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/menu
// @desc    Add a menu item
// @access  Private (Admin ideally, but just private for now)
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;

    const menuItem = new MenuItem({
      name,
      description,
      price,
      imageUrl
    });

    const createdItem = await menuItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;