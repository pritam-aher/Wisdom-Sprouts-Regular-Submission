const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const number = Number(await rl.question('Enter a number: '));
  rl.close();
  if (!Number.isFinite(number)) return console.log('Please enter a valid number.');

  for (let i = 1; i <= 10; i += 1) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
}

main();
