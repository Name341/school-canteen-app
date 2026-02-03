# Dockerfile для клиентской части приложения

# Используем официальный образ Node.js как базовый
FROM node:18-alpine

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci --only=production

# Копируем исходный код клиента
COPY . .

# Собираем приложение
RUN npm run build

# Используем образ nginx для раздачи статических файлов
FROM nginx:alpine

# Копируем собранные файлы в директорию nginx
COPY --from=0 /app/build /usr/share/nginx/html

# Копируем конфигурацию nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем порт
EXPOSE 3000

# Запускаем nginx
CMD ["nginx", "-g", "daemon off;"]