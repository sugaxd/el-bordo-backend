const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  nombre: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comentario: { type: String, required: true },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: [true, 'El nombre es obligatorio'], trim: true },
  precio: { type: Number, required: [true, 'El precio es obligatorio'], min: 0 },
  precioOriginal: { type: Number, default: null }, // precio tachado en ofertas
  descripcionCorta: { type: String, default: '' },
  descripcion: { type: String, required: [true, 'La descripción es obligatoria'] },
  imagen: { type: String, default: '' },
  imagenes: { type: [String], default: [] }, // imágenes adicionales
  categoria: { type: String, default: '' },
  destacado: {
    type: String,
    enum: ['ninguno', 'nuevo', 'oferta'],
    default: 'ninguno',
  },
  stock: { type: Number, default: null }, // null = sin control de stock
  reviews: [reviewSchema],
}, { timestamps: true });

// Rating promedio calculado
productSchema.virtual('rating').get(function () {
  if (!this.reviews || this.reviews.length === 0) return 0;
  const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / this.reviews.length).toFixed(1);
});

productSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
