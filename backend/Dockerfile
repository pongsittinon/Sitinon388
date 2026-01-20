FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

FROM node:18-alpine
WORKDIR /app
COPY --from=build /app /app
ENV DOCKER=true
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/api/demo || exit 1
CMD ["node", "server.js"]
