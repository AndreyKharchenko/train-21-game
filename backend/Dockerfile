# Using an official Node.js base image
FROM node:22.12.0-alpine

# Working directory inside the container
WORKDIR /app

# Copying package.json and package-lock.json
COPY package*.json /app

# Install dependencies
RUN npm install

# Copying the rest of the application
COPY . .

# Build
RUN npm run build

EXPOSE 5000

CMD ["npm", "run", "start"]