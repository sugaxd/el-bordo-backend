const multer = require('multer');
const path = require('path');

const storage = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => cb(null, `uploads/${folder}`),
    filename: (req, file, cb) => {
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, unique + path.extname(file.originalname));
    },
  });

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) return cb(null, true);
  cb(new Error('Solo se permiten imágenes (jpg, png, webp, gif)'));
};

const limits = { fileSize: 5 * 1024 * 1024 };

// imagen principal (1 archivo)
const uploadProduct = multer({ storage: storage('products'), fileFilter, limits });
const uploadUser = multer({ storage: storage('users'), fileFilter, limits });

module.exports = { uploadProduct, uploadUser };
