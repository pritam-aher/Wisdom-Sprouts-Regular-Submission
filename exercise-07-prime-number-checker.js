const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const number = Number(await rl.question('Enter a whole number: '));
  rl.close();
  if (!Number.isInteger(number)) return console.log('Please enter a whole number.');

  let isPrime = number >= 2;
  for (let divisor = 2; divisor <= Math.sqrt(number) && isPrime; divisor += 1) {
    if (number % divisor === 0) isPrime = false;
  }
  console.log(isPrime ? `${number} is a prime number.` : `${number} is not a prime number.`);
}

main();
