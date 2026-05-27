const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const {body} = require('express-validator');
const handleValidationErrors = require('../middlewares/handleValidationErrors');
const User = require('../models/User');
const AuthMiddleware = require('../middlewares/AuthMiddleware');

router.get('/me', AuthMiddleware, userController.me);
router.post('/register',[
    body('name').notEmpty().withMessage('Name is required'),
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email'),
    body('email').custom(async value => {
        const user = await User.findOne({email: value});
        if (user) {
          throw new Error('Email already in use');
        }
      }),
    body('password').notEmpty().withMessage('Password is required').isLength({min: 8}).withMessage('Password must be at least 8 characters long'),
],handleValidationErrors, userController.register);
router.post('/login',[
    body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email'),
    body('password').notEmpty().withMessage('Password is required'),
],handleValidationErrors, userController.login);

router.post('/logout', userController.logout);
module.exports = router;