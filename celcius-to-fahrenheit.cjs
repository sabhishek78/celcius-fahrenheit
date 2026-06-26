/* celsius-to-fahrenheit.js */
const converters = require('./converters.cjs');
// const { celsiusToFahrenheit } = require('./converters.js');
const celsiusInput = process.argv[2]; // get the 3rd input from the argument list
const fahrenheitValue = celsiusToFahrenheit(celsiusInput);

console.log(`${celsiusInput} degrees Celsius = ${fahrenheitValue} degrees Fahrenheit`);