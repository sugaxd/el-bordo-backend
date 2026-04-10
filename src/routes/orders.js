const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { verifyToken, isAdmin } = require('../middleware/auth');

// GET /api/orders — Admin ve todas, cliente ve las suyas
router.get('/', verifyToken, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
    const orders = await Order.find(filter)
      .populate('user', 'nombre email')
      .populate('products.product', 'nombre precio imagen')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders — Crear una orden (usuario autenticado)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { totalPrice, products } = req.body;

    if (!products || products.length === 0)
      return res.status(400).json({ message: 'La orden debe tener al menos un producto' });

    const order = new Order({
      totalPrice,
      user: req.user._id,
      products,
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
