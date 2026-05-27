const multer = require('multer');
const path = require('path');

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Photo must be an image'));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_BYTES },
});

/**
 * Runs multer then maps errors to JSON. Invalid type / oversize never hit disk.
 */
function recipePhotoUpload(req, res, next) {
  upload.single('photo')(req, res, (err) => {
    if (!err) return next();
    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        errors: { photo: { msg: 'Photo must be less than 5MB' } },
      });
    }
    if (err.message === 'Photo must be an image') {
      return res.status(400).json({
        errors: { photo: { msg: err.message } },
      });
    }
    return next(err);
  });
}

module.exports = upload;
module.exports.recipePhotoUpload = recipePhotoUpload;
