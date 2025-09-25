FROM mcr.microsoft.com/playwright:v1.55.1-jammy

WORKDIR /app

# Disable SSL strict checking
RUN npm config set strict-ssl false
RUN npm config set registry "http://registry.npmjs.org/"

# Copy package files first (for caching layer)
COPY package*.json ./
RUN npm install

# Copy your script
COPY program.js .

CMD ["node", "program.js"]