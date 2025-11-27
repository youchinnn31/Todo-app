"use strict";

const deleteCompleted = async () => {
  const checkboxes = document.querySelectorAll(".task-checkbox:checked");
  const taskIds = [];

  checkboxes.forEach((checkbox) => {
    const taskId = checkbox.id.replace("task-", "");
    taskIds.push(taskId);
  });

  if (taskIds.length === 0) return;

  try {
    const response = await fetch("/todo-app/delete-multiple", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ taskIds: taskIds }),
    });

    let json;
    try {
      json = await response.json();
    } catch {
      json = null;
    }

    if (response.ok && json && json.success) {
      checkboxes.forEach((checkbox) => {
        const taskElement =
          checkbox.closest(".list-group-item") ||
          checkbox.closest("li") ||
          checkbox.parentElement;
        if (taskElement) taskElement.remove();
      });
    } else {
      alert("削除に失敗しました。");
    }
  } catch {
    alert("ネットワークエラーが発生しました。");
  }
};

module.exports = {
  deleteCompleted,
};
