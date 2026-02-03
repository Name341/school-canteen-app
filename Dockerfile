# Dockerfile для серверной части приложения

# Используем официальный образ Node.js как базовый
FROM node:18-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY server/package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production

# Копируем исходный код сервера
COPY server/ .

# Создаем непrivileged пользователя
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Меняем владельца файлов на непrivileged пользователя
RUN chown -R nextjs:nodejs /app
USER nextjs

# Открываем порт
EXPOSE 3000

# Команда для запуска приложения
CMD ["npm", "start"]