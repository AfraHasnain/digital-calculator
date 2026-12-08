const readlineSync = require('readline-sync');
const chalk = require('chalk');

console.log(chalk.blue.bold("\n===== DIGITAL CALCULATOR =====\n"));

const num1 = Number(readlineSync.question("Enter first number: "));
const num2 = Number(readlineSync.question("Enter second number: "));

console.log(chalk.yellow("\nSelect Operation:"));
console.log("1. Addition (+)");
console.log("2. Subtraction (-)");
console.log("3. Multiplication (*)");
console.log("4. Division (/)");

const choice = readlineSync.question(chalk.white("\nYour Choice (1-4): "));

if (choice === "1") {
  const result = num1 + num2;
  console.log(chalk.green(`\nResult of Addition: ${result}`));
} else if (choice === "2") {
  const result = num1 - num2;
  console.log(chalk.green(`\nResult of Subtraction: ${result}`));
} else if (choice === "3") {
  const result = num1 * num2;
  console.log(chalk.green(`\nResult of Multiplication: ${result}`));
} else if (choice === "4") {
  if (num2 === 0) {
    console.log(chalk.red("\nError! 0 se divide nahi kar sakte!"));
  } else {
    const result = num1 / num2;
    console.log(chalk.green(`\nResult of Division: ${result}`));
  }
} else {
  console.log(chalk.red("\nWrong Choice! 1 se 4 tak likho."));
}