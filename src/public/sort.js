// src/public/sort.js
"use strict";
const sort = (sortType) => {
  const todoList = document.querySelector("#todo-list");
  const tasks = document.querySelectorAll("#todo-list > li");
  let compareFunction;

  switch (sortType) {
    //case内でoptionsを宣言するために"normal"のみ{}(ブロックスコープ)で囲う
    case "normal": {
      const options = { numeric: true, sensitivity: "base" };
      compareFunction = (a, b) => {
        const textOfA = a.querySelector(".todo-content").textContent;
        const textOfB = b.querySelector(".todo-content").textContent;
        return textOfA.localeCompare(textOfB, "ja", options);
      };
      break;
    }

    case "unfinished":
      compareFunction = (a, b) => {
        const isACompleted = a.querySelector(".task-checkbox").checked;
        const isBCompleted = b.querySelector(".task-checkbox").checked;
        return isACompleted - isBCompleted;
      };
      break;

    case "due-date-earlier":
      compareFunction = (a, b) => {
        const dueDateA = new Date(a.querySelector(".due-date").dataset.dueDate);
        const dueDateB = new Date(b.querySelector(".due-date").dataset.dueDate);
        return dueDateA - dueDateB;
      };
      break;

    case "newer":
      compareFunction = (a, b) => {
        const idA = parseInt(
          a.querySelector(".task-checkbox").id.replace("task-", ""),
          10,
        );
        const idB = parseInt(
          b.querySelector(".task-checkbox").id.replace("task-", ""),
          10,
        );
        return idB - idA;
      };
      break;
    case "older":
      compareFunction = (a, b) => {
        const idA = parseInt(
          a.querySelector(".task-checkbox").id.replace("task-", ""),
          10,
        );
        const idB = parseInt(
          b.querySelector(".task-checkbox").id.replace("task-", ""),
          10,
        );
        return idA - idB;
      };
      break;

    default:
      return;
  }

  const sortedList = [...tasks].sort(compareFunction);
  todoList.replaceChildren(...sortedList);
};

module.exports = {
  sort,
};
