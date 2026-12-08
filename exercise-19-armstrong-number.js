const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const raw = (await rl.question('Enter a non-negative whole number: ')).trim();
  rl.close();
  if (!/^\d+$/.test(raw)) return console.log('Please enter a non-negative whole number.');

  const digits = [...raw].map(Number);
  const power = digits.length;
  const sum = digits.reduce((total, digit) => total + digit ** power, 0);
  const number = Number(raw);
  console.log(sum === number ? `${number} is an Armstrong number.` : `${number} is not an Armstrong number.`);
}

main();
