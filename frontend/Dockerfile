FROM docker.io/library/node:21-alpine3.18

WORKDIR /frontend

# COPY package.json ./
# COPY package-lock.json ./
# COPY src/ ./src
# COPY public/ ./public
# COPY index.html ./
COPY . .

RUN npm install

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]