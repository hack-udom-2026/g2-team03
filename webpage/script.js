// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const form = document.getElementById("homework-form");
const input = document.getElementById("homework-input");
const list = document.getElementById("homework-list");

let homeworks = [];

async function loadHomeworks() {
  const response = await fetch("/api/items");
  homeworks = await response.json();
  showHomeworks();
}

function showHomeworks() {
  list.replaceChildren();
  homeworks.forEach((item, index) => {
    const row = document.createElement("li");
    const number = document.createElement("span");
    number.className = "number";
    number.textContent = index + 1;
    const text = document.createElement("span");
    text.className = "title";
    text.textContent = item.title;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "edit";
    edit.textContent = "แก้ไข";
    edit.addEventListener("click", () => startEdit(item.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "ลบ";
    remove.addEventListener("click", () => removeHomework(item.id));
    row.append(number, text, edit, remove);
    list.append(row);
  });
}

function startEdit(id) {
  const index = homeworks.findIndex((entry) => entry.id === id);
  const row = list.children[index];
  const title = row.querySelector(".title");
  const edit = row.querySelector(".edit");
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = homeworks[index].title;

  const save = document.createElement("button");
  save.type = "button";
  save.className = "edit";
  save.textContent = "บันทึก";
  save.addEventListener("click", () => finish(true));

  async function finish(keep) {
    const value = editInput.value.trim();
    if (keep && value) {
      await fetch(`/api/items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: value }),
      });
      await loadHomeworks();
    } else {
      showHomeworks();
    }
  }

  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") finish(false);
  });

  title.replaceWith(editInput);
  edit.replaceWith(save);
  editInput.focus();
  editInput.select();
}

async function removeHomework(id) {
  await fetch(`/api/items/${id}`, { method: "DELETE" });
  await loadHomeworks();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  input.value = "";
  await loadHomeworks();
});

loadHomeworks();
