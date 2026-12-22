const cars = ["Audi", "BMW", "Honda", "Toyota", "Hyundai"];
const arrayDisplay = document.getElementById("arrayDisplay");
const searchInput = document.getElementById("searchInput");
const searchResult = document.getElementById("searchResult");

function displayCars(matchIndex = -1) {
  arrayDisplay.replaceChildren();
  cars.forEach((car, index) => {
    const item = document.createElement("span");
    item.className = index === matchIndex ? "chip matched" : "chip";
    item.textContent = car;
    arrayDisplay.append(item);
  });
}

document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  const index = cars.findIndex((car) => car.toLowerCase() === query);
  displayCars(index);
  searchResult.textContent = index === -1 ? "Not Found" : "Found: " + cars[index];
});

displayCars();
