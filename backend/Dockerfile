# Backend Dockerfile for Node.js with Express.js
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose API port
EXPOSE 8080

# Start the server
CMD ["node", "server.js"]