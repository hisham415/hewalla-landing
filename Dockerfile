# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source files
COPY . .

# Build settings (Vite reads them at build time). Empty values use the
# defaults in src/config/links.ts and vite.config.ts.
ARG VITE_APP_BASE_URL
ARG VITE_API_BASE_URL
ARG VITE_SITE_URL
ARG VITE_PLAY_STORE_URL
ARG VITE_APP_STORE_URL
ARG VITE_QR_TARGET_URL
ENV VITE_APP_BASE_URL=${VITE_APP_BASE_URL} \
    VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_SITE_URL=${VITE_SITE_URL} \
    VITE_PLAY_STORE_URL=${VITE_PLAY_STORE_URL} \
    VITE_APP_STORE_URL=${VITE_APP_STORE_URL} \
    VITE_QR_TARGET_URL=${VITE_QR_TARGET_URL}

# Build the app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose ports
EXPOSE 80 443

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
