//Kelvin temperature forecasted today
const kelvin = 0;
//Temperature of celsius forecasted today
const celsius = kelvin - 273;
//Temperature of fahrenheit forecasted today
const fahrenheit = Math.floor(celsius * (9 / 5) + 32);
//Converting celsius to Newton scale
const Newton = Math.floor(celsius * (33 / 100));

console.log(`The temperature is ${fahrenheit} degrees Fahrenheit.`);
//Output: The temperature is -460 degrees Fahrenheit.
console.log(Newton);
//Output: -91
