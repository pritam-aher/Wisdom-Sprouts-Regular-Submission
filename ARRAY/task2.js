const marks = [];
const markInput = document.getElementById("markInput");
const marksList = document.getElementById("marksList");
const results = document.getElementById("results");

function displayMarks() {
  marksList.textContent = "Marks: " + (marks.join(", ") || "None");
}

document.getElementById("marksForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const mark = Number(markInput.value);
  if (markInput.value === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) return;
  marks.push(mark);
  markInput.value = "";
  displayMarks();
  results.textContent = "Click Calculate to update the results.";
  markInput.focus();
});

document.getElementById("calculate").addEventListener("click", () => {
  if (marks.length === 0) {
    results.textContent = "Add at least one mark first.";
    return;
  }
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const lines = [
    "Total Marks: " + Number(total.toFixed(2)),
    "Average Marks: " + (total / marks.length).toFixed(2),
    "Highest Mark: " + Math.max(...marks),
    "Lowest Mark: " + Math.min(...marks)
  ];
  results.replaceChildren();
  lines.forEach((line) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    results.append(paragraph);
  });
});

document.getElementById("resetMarks").addEventListener("click", () => {
  marks.length = 0;
  markInput.value = "";
  displayMarks();
  results.textContent = "Add marks and click Calculate.";
});
