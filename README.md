# Month Creator
A program that returns a month of the year, alongside a season, based on number input, with tests that aid in checking whether the code works as expected. Includes feature flags for disabling and enabling features when necessary, and logs that are useful for keeping track of inputs on the program when ran.

## Project Scope
In this project, the `Month` class holds most of the code and logic, and includes the following:
- A Constructor that initializes the month value `monthNum` to be used create one `Month` object.
- A setter, `setMonthNumber(monthNum)` that largely does the same as the constructor, but is meant to set up the month objects to be made.
- `getMonthNumber()`, which returns the input rounded, and converted `monthNumber` (1-12) to be output.
- `getMonthName()`, which gets the name of the month (January-December) out of `monthList` corresponding to a month number, and outputs it.
- `getSeason`, which returns a season of the year based on the month number (12-2 returns Winter, 3-5 returns Spring, 6-8 returns Summer, & 9-11 returns Fall)
- `toString`, which converts the results of the previous 3 functions to a string that is returned when the function is called.
- `equals(month2)`, a function that compares two month numbers (`month2` being compared with the main `monthNumber`), and outputs Yes or No based on whether them being equal is true or false.
  
The constructor and setter contain a lot of the same code that aid in object creation, but they also have:
- Variable `m` that converts any `monthNum` input to a Number if it is not one already, which is then rounded to a whole number if the input is a decimal.
- `totalMonthInputAttempts` is incremented after a `monthNum` input.
- Two `if` statements for validating if `monthNum` is a number or string to be converted to a number, and validating if `monthNum` is in range 1-12. If `monthNum` is invalidated, invalidMonthInputs is incremented, a metric is output and an error (either `TypeError` or `RangeError`) is thrown.

Outside of the `Month` class, there are some example `Month` objects to demonstrate the code, as well as a `reportMetrics` function, which counts input attempts of the `Month` objects that are created, which are output. Finally, `module.exports = Month` exports the `Month` class to `month.test.js`.

Note: While this project involves creating months, it does not include creating dates, days, or any other calendar systems.

## BDD Evidence
To show that the code works as expected, an example is listed below:
- Given: A `Month` object `testMonth` is created, with `"2.5"` as the input month number.
- When: The constructor starts by creating a month, converts the string `"2.5"` to a usable number, rounds the decimal `2.5` to a whole number, becoming `3`.
- Then: Since the month number is now `3`, the corresponding month that would be output would be `"March"`.
- Automated test: In `month.test.js`, the test that checks it is `"String 2.5 is converted to an integer, " + "rounds to month number 3 and returns March"`.

## Run the project locally

Requires Node.js and npm.

```bash
git clone https://github.com/JazzySkraps074/month-creator.git
cd month-creator
npm install
node month.js
```

To run the tests:
```bash
npm test
```
