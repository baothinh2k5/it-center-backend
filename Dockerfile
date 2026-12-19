FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

# Cài dependencies trước để tận dụng Docker layer cache
COPY package*.json ./
RUN npm ci --omit=dev

# Copy toàn bộ mã nguồn ứng dụng
COPY server.js ./
COPY src ./src

# Chạy bằng user không phải root để tăng bảo mật
USER node

EXPOSE 3000

CMD ["node", "server.js"]
