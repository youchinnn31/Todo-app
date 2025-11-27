//src/public/todo_app.js
"use strict";

const { search } = require("./search");
const { sort } = require("./sort");
const { check } = require("./check");
const { deleteCompleted } = require("./checked_delete");
const { date_color } = require("./date_color");

const searchButton = document.getElementById("search-button");
const sortOptions = document.querySelectorAll(".sort-option");
const checkboxes = document.querySelectorAll(".task-checkbox");
const deleteButton = document.getElementById("delete-completed-button");

searchButton.addEventListener("click", () => {
  const searchWord = document.getElementById("search").value;
  search(searchWord);
});

sortOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const sortType = option.dataset.sortBy;
    sort(sortType);
  });
});

checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const content = document.querySelector(`label[for="${checkbox.id}"]`);
    const taskId = checkbox.id.replace("task-", "");
    check(checkbox, content, taskId);
  });
});

if (deleteButton) {
  deleteButton.addEventListener("click", () => {
    deleteCompleted();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  date_color();
});
