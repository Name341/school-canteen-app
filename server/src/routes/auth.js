const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Маршрут для регистрации пользователя
router.post('/register', register);

// Маршрут для авторизации пользователя
router.post('/login', login);

module.exports = router;