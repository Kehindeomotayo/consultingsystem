#Base image
FROM node:18-alpine AS builder

#Working directory
WORKDIR /app

#Copy and install dependencies
COPY package.json ./
RUN npm install

#Copy all and build it
COPY . .
RUN npm run build

#Production Stage
FROM node:18-alpine AS runner

#Working directory
WORKDIR /app

#Copy the necessary files for running the app
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

#Set environment to production
ENV NODE_ENV=production

#Expose port
EXPOSE 3000

#Start the application
CMD ["npm", "start"]




# # Base Image
# FROM node:18-alpine

# # Working directory
# WORKDIR /app

# # Copy package files
# COPY package.json package-lock.json* ./

# # Install dependencies
# RUN npm install

# # Copy all project files
# COPY . .

# # Build the Next.js app
# RUN npm run build

# # Expose port
# EXPOSE 3000

# # Start the application
# CMD ["npm", "start"]