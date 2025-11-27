"use strict";
const search = (searchWord) => {
  const todos = document.querySelectorAll(
    "#todo-list > li > label > .todo-content",
  );
  todos.forEach((todo) => {
    if (searchWord !== "" && todo.textContent.includes(searchWord) === true) {
      todo.classList.add("matched");
    } else {
      todo.classList.remove("matched");
    }
  });
};

module.exports = {
  search,
};
