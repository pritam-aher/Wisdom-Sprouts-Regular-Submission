const names = [];
const nameInput = document.getElementById("nameInput");
const nameList = document.getElementById("nameList");

function displayNames() {
  nameList.replaceChildren();
  names.forEach((name) => {
    const item = document.createElement("li");
    item.textContent = name;
    nameList.append(item);
  });
}

document.getElementById("nameForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  names.push(name);
  nameInput.value = "";
  displayNames();
  nameInput.focus();
});

document.getElementById("sortNames").addEventListener("click", () => {
  names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  displayNames();
});

document.getElementById("resetNames").addEventListener("click", () => {
  names.length = 0;
  nameInput.value = "";
  displayNames();
});
