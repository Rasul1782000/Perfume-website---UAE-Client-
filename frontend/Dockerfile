# Multi-stage production Dockerfile for Vite React frontend
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --legacy-peer-deps

COPY . .

# Optional build-time API URL for Vite (VITE_* vars are embedded at build time)
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build

# Production runtime stage
FROM nginx:1.27-alpine AS runner

# Render provides PORT at runtime; default to 8080 for local use
ENV PORT=8080

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 8080

# nginx:alpine entrypoint automatically envsubst-templates into /etc/nginx/conf.d/
CMD ["nginx", "-g", "daemon off;"]
