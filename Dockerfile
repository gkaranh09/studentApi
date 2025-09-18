
FROM node:20-alpine


WORKDIR /app


COPY package*.json ./


RUN npm ci


COPY . .
# Start the app
CMD ["npm", "run", "start"]
