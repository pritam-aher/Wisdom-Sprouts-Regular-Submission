const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const raw = (await rl.question('Enter a whole number: ')).trim();
  rl.close();
  if (!/^[+-]?\d+$/.test(raw)) return console.log('Please enter a whole number.');

  let number = Math.abs(Number(raw));
  let sum = 0;
  do {
    sum += number % 10;
    number = Math.floor(number / 10);
  } while (number > 0);
  console.log(`Sum of digits: ${sum}`);
}

main();
