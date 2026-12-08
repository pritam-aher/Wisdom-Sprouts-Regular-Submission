const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const value = Number(await rl.question('Enter a number: '));
  rl.close();

  if (!Number.isFinite(value)) {
    console.log('Please enter a valid number.');
  } else if (value > 0) {
    console.log('The number is positive.');
  } else if (value < 0) {
    console.log('The number is negative.');
  } else {
    console.log('The number is zero.');
  }
}

main();
