const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const securityMiddleware = require('./middleware/security');
const { corsOptions } = require('./config/security');
const authRoutes = require('./routes/auth');
const notificationRoutes = require('./routes/notifications');

const app = express();
const port = process.env.PORT || 3000;

// Middleware безопасности
app.use(securityMiddleware);

// Обработка JSON тела запроса
app.use(express.json());

// Маршруты
app.use('/api/auth', authRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('Сервер веб-приложения для учета питания в школьной столовой');
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на порту ${port}`);
});