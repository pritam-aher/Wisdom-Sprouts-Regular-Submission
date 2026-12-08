const results = [];
for (let number = 1; number <= 50; number += 1) {
  if (number % 15 === 0) results.push('FizzBuzz');
  else if (number % 3 === 0) results.push('Fizz');
  else if (number % 5 === 0) results.push('Buzz');
  else results.push(String(number));
}
console.log(results.join(', '));
