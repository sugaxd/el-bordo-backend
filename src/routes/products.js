const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { uploadProduct } = require('../middleware/upload');

// Multer: imagen principal + hasta 5 imágenes adicionales
const uploadFields = uploadProduct.fields([
  { name: 'imagen', maxCount: 1 },
  { name: 'imagenes', maxCount: 5 },
]);

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('reviews.user', 'nombre');
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products
router.post('/', verifyToken, isAdmin, uploadFields, async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.files?.imagen?.[0])
      data.imagen = `/uploads/products/${req.files.imagen[0].filename}`;

    if (req.files?.imagenes)
      data.imagenes = req.files.imagenes.map(f => `/uploads/products/${f.filename}`);

    if (data.precioOriginal === '') data.precioOriginal = null;
    if (data.stock === '') data.stock = null;

    const product = new Product(data);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id
router.put('/:id', verifyToken, isAdmin, uploadFields, async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.files?.imagen?.[0])
      data.imagen = `/uploads/products/${req.files.imagen[0].filename}`;

    if (req.files?.imagenes) {
      // Agregar nuevas imágenes a las existentes
      const nuevas = req.files.imagenes.map(f => `/uploads/products/${f.filename}`);
      const producto = await Product.findById(req.params.id);
      data.imagenes = [...(producto.imagenes || []), ...nuevas];
    }

    if (data.precioOriginal === '') data.precioOriginal = null;
    if (data.stock === '') data.stock = null;

    // Permitir eliminar imágenes adicionales específicas
    if (data.imagenesEliminar) {
      const aEliminar = JSON.parse(data.imagenesEliminar);
      const producto = await Product.findById(req.params.id);
      data.imagenes = (data.imagenes || producto.imagenes || []).filter(img => !aEliminar.includes(img));
      delete data.imagenesEliminar;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products/:id/reviews — Agregar reseña
router.post('/:id/reviews', verifyToken, async (req, res) => {
  try {
    const { rating, comentario } = req.body;
    if (!rating || !comentario)
      return res.status(400).json({ message: 'Rating y comentario son requeridos' });

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    // Un usuario solo puede dejar una reseña por producto
    const yaReseñó = product.reviews.find(r => r.user.toString() === req.user._id.toString());
    if (yaReseñó)
      return res.status(400).json({ message: 'Ya dejaste una reseña para este producto' });

    product.reviews.push({
      user: req.user._id,
      nombre: req.user.nombre,
      rating: Number(rating),
      comentario,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
