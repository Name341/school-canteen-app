const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { corsOptions, helmetOptions } = require('../config/security');

// Middleware для дополнительной безопасности
const securityMiddleware = [
  // Helmet для защиты от известных уязвимостей
  helmet(helmetOptions),
  
  // CORS настройки
  cors(corsOptions),
  
  // Ограничение количества запросов (100 за 15 минут)
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 минут
    max: 100, // ограничение для каждого IP
    message: 'Слишком много запросов с этого IP, попробуйте позже'
  }),
  
  // Дополнительные заголовки безопасности
  (req, res, next) => {
    // Защита от XSS
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Защита от MIME type sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // Защита от кликджекинга
    res.setHeader('X-Frame-Options', 'DENY');
    
    // Управлениеreferrer policy
    res.setHeader('Referrer-Policy', 'no-referrer');
    
    next();
  }
];

module.exports = securityMiddleware;