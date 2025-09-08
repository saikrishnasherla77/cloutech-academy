FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
# Use npm install for broader compatibility (avoids CI-specific lock validations)
RUN npm install --only=production --no-audit --no-fund
COPY . .
EXPOSE 8080
CMD ["npm", "start"]



