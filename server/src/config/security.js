// Конфигурация безопасности приложения

// Параметры для хеширования паролей
const bcrypt = require('bcrypt');
const saltRounds = 12;

// Параметры для JWT
const jwt = require('jsonwebtoken');
const jwtSecret = process.env.JWT_SECRET || 'canteen_secret_key_2023';
const jwtExpiration = '24h';

// Параметры для HTTPS (в production должно быть true)
const useHttps = process.env.NODE_ENV === 'production';

// CORS настройки
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};

// Настройки безопасности для cookies
const cookieOptions = {
  httpOnly: true,
  secure: useHttps,
  sameSite: 'strict',
  maxAge: 24 * 60 * 60 * 1000 // 24 часа
};

// Настройки helmet для дополнительной безопасности
const helmetOptions = {
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
};

module.exports = {
  bcrypt,
  saltRounds,
  jwtSecret,
  jwtExpiration,
  useHttps,
  corsOptions,
  cookieOptions,
  helmetOptions
};