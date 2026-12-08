const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const terms = Number(await rl.question('How many terms? '));
  rl.close();
  if (!Number.isInteger(terms) || terms < 1 || terms > 1000) {
    return console.log('Enter a whole number from 1 to 1000.');
  }

  const sequence = [];
  let first = 0;
  let second = 1;
  for (let i = 0; i < terms; i += 1) {
    sequence.push(first);
    [first, second] = [second, first + second];
  }
  console.log(`Fibonacci sequence: ${sequence.join(', ')}`);
}

main();
