# Stage 1: Build dependencies and compile
FROM node:24.14-alpine AS builder

# Устанавливаем рабочую директорию
WORKDIR /app

# Копируем только файлы пакетов для эффективного кэширования слоев
COPY package.json package-lock.json* ./

# Clean install для надежности и скорости (кэшируется, если package.json не менялся)
RUN npm ci

# Копируем исходный код
COPY . .

# Собираем production билд React/Vite приложения
RUN npm run build

# Stage 2: Serve using lightweight Nginx
FROM nginx:1.29-alpine

# Копируем конфиг Nginx для поддержки SPA-роутинга
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Копируем собранные статические файлы из первой стадии
COPY --from=builder /app/dist /usr/share/nginx/html

# Прокидываем 80 порт
EXPOSE 80

# Запускаем nginx на переднем плане
CMD ["nginx", "-g", "daemon off;"]