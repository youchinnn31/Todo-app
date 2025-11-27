const { Sequelize, DataTypes } = require("sequelize");
const path = require("path");

//SQLiteデータベースの接続
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../database.sqlite"), //データベースファイルの場所
});

//ToDoモデルの定義
const ToDo = sequelize.define("ToDo", {
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  completed: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false, //デフォルトはfalse(未完了)
  },
});

//データベースと同期
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }

  await sequelize.sync();
})();

module.exports = { ToDo };
