// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const homeworks = [
  "อ่านหนังสือภาษาไทย บทที่ 3",
  "ทำโจทย์คณิตศาสตร์ หน้า 42",
  "ส่งรายงานวิทยาศาสตร์",
];

const form = document.getElementById("homework-form");
const input = document.getElementById("homework-input");
const list = document.getElementById("homework-list");

function showHomeworks() {
  list.replaceChildren();
  homeworks.forEach((title, index) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    number.className = "number";
    number.textContent = index + 1;
    const text = document.createElement("span");
    text.className = "title";
    text.textContent = title;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "edit";
    edit.textContent = "แก้ไข";
    edit.addEventListener("click", () => startEdit(index));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "ลบ";
    remove.addEventListener("click", () => {
      homeworks.splice(index, 1);
      showHomeworks();
    });
    item.append(number, text, edit, remove);
    list.append(item);
  });
}

function startEdit(index) {
  const item = list.children[index];
  const title = item.querySelector(".title");
  const edit = item.querySelector(".edit");
  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = homeworks[index];

  const save = document.createElement("button");
  save.type = "button";
  save.className = "edit";
  save.textContent = "บันทึก";
  save.addEventListener("click", () => finish(true));

  function finish(keep) {
    const value = editInput.value.trim();
    if (keep && value) homeworks[index] = value;
    showHomeworks();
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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  homeworks.push(title);
  input.value = "";
  showHomeworks();
});

showHomeworks();
