const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  getNotifications,
  markAsRead,
  getUnreadCount
} = require('../controllers/notificationController');

// Получение уведомлений пользователя
router.get('/', authenticateToken, getNotifications);

// Пометка уведомления как прочитанного
router.put('/:id/read', authenticateToken, markAsRead);

// Получение количества непрочитанных уведомлений
router.get('/unread-count', authenticateToken, getUnreadCount);

module.exports = router;