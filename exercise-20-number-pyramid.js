for (let row = 1; row <= 5; row += 1) {
  let line = '';
  for (let number = 1; number <= row; number += 1) line += number;
  for (let number = row - 1; number >= 1; number -= 1) line += number;
  console.log(line);
}
