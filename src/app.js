// src/app.js
"use strict";
const express = require("express");
const nunjucks = require("nunjucks");
const path = require("path");
const methodOverride = require("method-override");

const { ToDo } = require("./models/todo");

// Expressアプリの初期化
const app = express();

const PORT = process.env.PORT || 3000;

// Nunjucksの設定
nunjucks.configure(path.join(__dirname, "./views"), {
  autoescape: true,
  express: app, // Expressに統合
  watch: true, //テンプレートの自動リロード
});

//クエリパラメータの_method機の値でリクエストメソッドを上書きする
//例: 「POST /resource?_method=delete」は「DELETE /resorce」に上書きされる
app.use(methodOverride("_method"));

// 静的ファイルを提供する設定(CSS, 画像など)
app.use(express.static(path.join(__dirname, "./public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // JSON body をパースする

// ルートハンドラー(トップページ)
app.get("/", (req, res) => {
  res.render("index.njk", {});
});

app.get("/todo-app", async (req, res) => {
  const todoList = await ToDo.findAll();
  res.render("todo_app.njk", { todoList });
});

app.post("/todo-app", async (req, res) => {
  const { content, dueDate } = req.body;
  if (content) {
    await ToDo.create({ content, dueDate });
  }
  res.redirect("/todo-app");
});

app.patch("/todo-app/:id", async (req, res) => {
  const taskId = req.params.id;
  const todo = await ToDo.findByPk(taskId);
  const newCompletedState = !todo.completed;

  await ToDo.update(
    { completed: newCompletedState },
    { where: { id: taskId } },
  );

  res.json({ seuccess: true, completed: newCompletedState });
});

//ルートハンドラー(複数メッセージ削除) - :id より前に置く
app.delete("/todo-app/delete-multiple", async (req, res) => {
  const { taskIds } = req.body;

  if (Array.isArray(taskIds) && taskIds.length > 0) {
    await ToDo.destroy({ where: { id: taskIds } });
  }

  res.json({ success: true });
});

//ルートハンドラー(メッセージ削除)
app.delete("/todo-app/:id", async (req, res) => {
  const todoId = req.params.id;
  await ToDo.destroy({ where: { id: todoId } });
  res.redirect("/todo-app");
});

//ルートハンドラー(メッセージ全削除)
app.delete("/todo-app", async (req, res) => {
  await ToDo.destroy({ where: {} });
  res.redirect("/todo-app");
});

// サーバーのポート設定と起動
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
