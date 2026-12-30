const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
  const rl = readline.createInterface({ input, output });
  const value = await rl.question('Enter a string: ');
  rl.close();
  let vowels = 0;
  let consonants = 0;
  for (const character of value.toLowerCase()) {
    if (/[a-z]/.test(character)) {
      if ('aeiou'.includes(character)) vowels += 1;
      else consonants += 1;
    }
  }
  console.log(`Vowels: ${vowels}`);
  console.log(`Consonants: ${consonants}`);
}

main();
