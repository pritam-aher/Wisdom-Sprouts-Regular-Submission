const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const secret = Math.floor(Math.random() * 10) + 1;
  let guess = NaN;

  while (guess !== secret) {
    guess = Number(await rl.question('Guess a number between 1 and 10: '));
    if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
      console.log('Enter a whole number from 1 to 10.');
    } else if (guess !== secret) {
      console.log('Not yet. Try again.');
    }
  }

  rl.close();
  console.log(`Correct! The number was ${secret}.`);
}

main();
