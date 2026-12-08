const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const number = Number(await rl.question('Enter a positive whole number: '));
  rl.close();
  if (!Number.isInteger(number) || number < 1) return console.log('Enter a positive whole number.');

  const divisors = [];
  for (let divisor = 1; divisor <= number; divisor += 1) {
    if (number % divisor === 0) divisors.push(divisor);
  }
  console.log(`Divisors of ${number}: ${divisors.join(', ')}`);
}

main();
