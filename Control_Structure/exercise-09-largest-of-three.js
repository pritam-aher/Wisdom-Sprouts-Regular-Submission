const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const values = (await rl.question('Enter three numbers separated by spaces: '))
    .trim().split(/[\s,]+/).map(Number);
  rl.close();
  if (values.length !== 3 || values.some((value) => !Number.isFinite(value))) {
    return console.log('Please enter exactly three valid numbers.');
  }

  let largest = values[0];
  if (values[1] > largest) largest = values[1];
  if (values[2] > largest) largest = values[2];
  console.log(`The largest number is ${largest}.`);
}

main();
