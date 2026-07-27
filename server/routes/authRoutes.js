const express = require('express');
const router = express.Router();
const {
  signup, login, refreshToken, logout,
  signupValidation, loginValidation, handleValidationErrors
} = require('../controllers/authController');

router.post('/signup', signupValidation, handleValidationErrors, signup);
router.post('/login', loginValidation, handleValidationErrors, login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);

module.exports = router;