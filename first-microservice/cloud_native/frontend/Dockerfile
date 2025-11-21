# 1️⃣ Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Cài dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy toàn bộ source
COPY . .

# Build frontend
RUN npm run build

# 2️⃣ Production stage
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Copy build từ stage trước
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

# Expose port 3000
EXPOSE 3000

# Start app
CMD ["npm", "start"]
