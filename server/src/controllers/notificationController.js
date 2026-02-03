const Notification = require('../models/notification');

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.getUserNotifications(req.user.id);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения уведомлений' });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.markAsRead(id);
    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при пометке уведомления как прочитанного' });
  }
};

const getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.getUnreadCount(req.user.id);
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка получения количества непрочитанных уведомлений' });
  }
};

// Функция для создания уведомлений (используется другими контроллерами)
const createNotification = async (userId, title, message, type) => {
  try {
    const notification = await Notification.create({ userId, title, message, type });
    return notification;
  } catch (error) {
    console.error('Ошибка создания уведомления:', error);
    return null;
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  getUnreadCount,
  createNotification
};