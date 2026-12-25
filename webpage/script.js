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

const spookyToggle = document.getElementById("spooky-toggle");
spookyToggle.addEventListener("click", () => {
  const off = document.body.classList.toggle("no-spooky");
  spookyToggle.textContent = off ? "ผีและอนิเมชั่น: ปิด" : "ผีและอนิเมชั่น: เปิด";
  spookyToggle.setAttribute("aria-pressed", String(!off));
});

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

const ghostField = document.getElementById("ghosts");
for (let i = 0; i < 10; i++) {
  const ghost = document.createElement("div");
  ghost.className = "mini-ghost";
  ghost.style.left = `${Math.random() * 100}%`;
  ghost.style.top = `${Math.random() * 100}%`;
  ghost.style.width = `${28 + Math.random() * 44}px`;
  ghost.style.height = `${36 + Math.random() * 56}px`;
  ghost.style.setProperty("--x", `${25 + Math.random() * 50}vw`);
  ghost.style.animationDelay = `${-Math.random() * 6}s, ${-Math.random() * 5}s`;
  ghost.style.animationDuration = `${12 + Math.random() * 8}s, ${3 + Math.random() * 2}s`;
  ghostField.append(ghost);
}

const scare = document.getElementById("scare");
let scareTimer;

function triggerScare() {
  scare.classList.add("show");
  document.body.classList.add("shaking");
  clearTimeout(scareTimer);
  scareTimer = setTimeout(() => {
    scare.classList.remove("show");
    document.body.classList.remove("shaking");
  }, 1400);
}

document.querySelector(".ghost").addEventListener("click", triggerScare);

