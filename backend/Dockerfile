FROM node:18-slim
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --silent
COPY . .
EXPOSE 4000
CMD ["node","index.js"]
