# Use Node.js 18
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json + package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project (including routes, middleware, schema.sql, etc.)
COPY . .

# Expose port
EXPOSE 4000

# Start the app
CMD ["npm", "run", "dev"]
