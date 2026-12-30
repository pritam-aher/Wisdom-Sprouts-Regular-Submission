const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const number = Number(await rl.question('Enter a whole number (0 to 170): '));
  rl.close();
  if (!Number.isInteger(number) || number < 0 || number > 170) {
    return console.log('Enter a whole number from 0 to 170.');
  }

  let factorial = 1;
  let counter = number;
  while (counter > 1) factorial *= counter--;
  const expression = number === 0 ? '0! = 1' : Array.from({ length: number }, (_, i) => number - i).join(' * ');
  console.log(`Factorial of ${number}: ${factorial}`);
  console.log(expression);
}

main();
