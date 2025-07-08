# Backend Dockerfile for Node.js with Express.js
FROM node:18-alpine

# Set working directory
WORKDIR /src

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose API port
EXPOSE 3001

# Start the server
CMD ["sh", "-c", "npx sequelize-cli db:migrate:status | grep 'down' && npx sequelize-cli db:migrate && npx sequelize-cli db:seed:all || echo 'No new migrations' && node src/server.js"]