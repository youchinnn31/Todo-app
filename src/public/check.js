// src/public/check.js
"use strict";
const check = async (checkbox, content, taskId) => {
  if (!content || !checkbox || !taskId) return; //safety check

  if (checkbox.checked) {
    content.classList.add("completed");
  } else {
    content.classList.remove("completed");
  }

  const response = await fetch(`/todo-app/${taskId}`, {
    method: "PATCH", //app.jsのpatchメソッド
  });

  if (response.ok) {
    const data = await response.json();
    const serverState = data.completed;
    if (content.classList.contains("completed") != serverState) {
      if (serverState) {
        content.classList.add("completed");
        checkbox.checked = true;
      } else {
        content.classList.remove("completed");
        checkbox.checked = false;
      }
    }
  }
};

module.exports = {
  check,
};
