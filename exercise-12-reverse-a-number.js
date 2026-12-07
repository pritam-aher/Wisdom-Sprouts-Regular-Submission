const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const raw = (await rl.question('Enter a whole number: ')).trim();
  rl.close();
  if (!/^[+-]?\d+$/.test(raw)) return console.log('Please enter a whole number.');

  let number = Math.abs(Number(raw));
  let reversed = 0;
  while (number > 0) {
    reversed = reversed * 10 + (number % 10);
    number = Math.floor(number / 10);
  }
  if (raw.startsWith('-')) reversed *= -1;
  console.log(`Reversed number: ${reversed}`);
}

main();
