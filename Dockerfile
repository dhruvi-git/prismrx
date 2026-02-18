# Use official Node image
FROM node:18-slim

# Create app directory
WORKDIR /usr/src/app

# Copy package files first to leverage Docker cache
COPY package*.json ./
COPY yarn.lock package-lock.json bun.lockb ./
# Install dependencies
RUN npm ci --silent

# Copy rest of the source
COPY . .

# Build the app (production build)
RUN npm run build

# Serve the built files with a lightweight static server
RUN npm install -g serve@14 --silent

EXPOSE 5173
CMD ["serve", "-s", "dist", "-l", "5173"]
