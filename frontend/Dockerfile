# Stage 1 - build
# Using an official Node.js base image
FROM node:22.12.0-alpine AS build

# Working directory inside the container
WORKDIR /app

# Copying package.json
COPY package.json /app

# Install dependencies
RUN npm install

# Copying the rest of the application
COPY . .

ARG VITE_API_BASE_URL
ARG VITE_WEBSOCKET_BASE_URL

ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_WEBSOCKET_BASE_URL=$VITE_WEBSOCKET_BASE_URL

# Build
RUN npm run build

# EXPOSE 5173

# CMD ["npm", "run", "preview"]

# Stage 2 - final
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]