const express = require('express');
const router = express.Router();
const recipesController = require('../controllers/recipesController');
const { body } = require('express-validator');
const handleValidationErrors = require('../middlewares/handleValidationErrors');
const AuthMiddleware = require('../middlewares/AuthMiddleware');
const { recipePhotoUpload } = require('../helpers/uploadPhoto');

router.get('/', recipesController.index);
router.get('/:id', recipesController.show);
router.post(
  '/:id/upload',
  recipePhotoUpload,
  (req, res, next) => {
    if (!req.file) {
      return res.status(400).json({
        errors: { photo: { msg: 'Photo is required' } },
      });
    }
    next();
  },
  handleValidationErrors,recipesController.upload
);
router.post('/',[
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('ingredients').notEmpty().isArray({min: 3}).withMessage('Ingredients must be at least 3 items'),
],handleValidationErrors, recipesController.store);
router.put('/:id', recipesController.update);
router.delete('/:id', recipesController.delete);

module.exports = router;