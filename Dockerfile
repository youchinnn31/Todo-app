FROM node:22-alpine

WORKDIR /app

# 依存だけ先にコピー
COPY package*.json ./

RUN npm install

# ソースコードと DB をコピー
COPY . .

# 🔥 dist を生成（必須）
RUN npm run build

# SQLite の権限（Sequelize が書き込むために必要）
#RUN chmod 666 database.sqlite

EXPOSE 3000

CMD ["npm", "start"]

