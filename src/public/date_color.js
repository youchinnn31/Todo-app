// src/public/date_color.js
"use strict";

const date_color = () => {
  const elements = document.querySelectorAll(".due-date");
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  elements.forEach((el) => {
    const dueStr = el.dataset.dueDate;
    const [year, month, day] = dueStr.split("-").map(Number);
    const due = new Date(year, month - 1, day);
    due.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((due - today) / (1000 * 60 * 60 * 24));

    if (isNaN(diffDays)) return;

    if (diffDays < 0) {
      el.style.color = "gray";
      el.textContent = `Expired (${dueStr})`;
    } else if (diffDays <= 3) {
      el.style.color = "red";
      if (diffDays <= 1) {
        el.textContent = `${diffDays} day left (${dueStr})`;
      } else {
        el.textContent = `${diffDays} days left (${dueStr})`;
      }
    } else if (diffDays <= 7) {
      el.style.color = "orange";
      el.textContent = `${diffDays} days left (${dueStr})`;
    } else {
      el.style.color = "green";
      el.textContent = `Due Date: ${dueStr}`;
    }
  });
};

module.exports = { date_color };
