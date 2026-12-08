const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const value = (await rl.question('Enter a string: ')).trim();
  rl.close();
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = [...normalized].reverse().join('');
  console.log(normalized === reversed ? `${value} is a palindrome.` : `${value} is not a palindrome.`);
}

main();
