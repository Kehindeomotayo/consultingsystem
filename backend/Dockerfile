# Backend Dockerfile for Node.js with Express.js
FROM node:18-alpine

# Set working directory
WORKDIR /src

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install
RUN npm install express-validator
RUN npm install winston

# Copy all project files
COPY . .

# Expose API port
EXPOSE 3001

# Start the server
CMD ["node", "src/server.js"]