
# Use official Node.js image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy application source code
COPY src ./src

# Expose application port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
