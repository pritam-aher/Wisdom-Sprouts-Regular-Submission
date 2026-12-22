const numbers = [];
let evenNumbers = [];
let oddNumbers = [];
const numberInput = document.getElementById("numberInput");

function displayArray(id, values) {
  document.getElementById(id).textContent = values.length ? values.join(", ") : "Empty";
}

document.getElementById("numberForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const number = Number(numberInput.value);
  if (numberInput.value === "" || !Number.isSafeInteger(number)) return;
  numbers.push(number);
  numberInput.value = "";
  // Clear old filtered results until the user filters the updated array.
  evenNumbers = [];
  oddNumbers = [];
  displayArray("originalNumbers", numbers);
  displayArray("evenNumbers", evenNumbers);
  displayArray("oddNumbers", oddNumbers);
  numberInput.focus();
});

document.getElementById("showEven").addEventListener("click", () => {
  evenNumbers = numbers.filter((number) => number % 2 === 0);
  displayArray("evenNumbers", evenNumbers);
});

document.getElementById("showOdd").addEventListener("click", () => {
  oddNumbers = numbers.filter((number) => number % 2 !== 0);
  displayArray("oddNumbers", oddNumbers);
});

document.getElementById("clearNumbers").addEventListener("click", () => {
  numbers.length = 0;
  evenNumbers = [];
  oddNumbers = [];
  numberInput.value = "";
  displayArray("originalNumbers", numbers);
  displayArray("evenNumbers", evenNumbers);
  displayArray("oddNumbers", oddNumbers);
});
