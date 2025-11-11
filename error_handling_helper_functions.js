// TODO: Create a function that validates user input
 function validateUserInput(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string.");
  }
  if (input.trim() === "") {
    throw new Error("Input cannot be empty.");
  }
  return input.trim();
}
// TODO: Create a function that demonstrates multiple error types 
function demonstrateErrors(value) {
  try {
    if (value === null) throw new ReferenceError("Value is null!");
    if (typeof value !== "number") throw new TypeError("Value must be a number!");
    if (value < 0) throw new RangeError("Value must be positive!");
    console.log("Value is valid:", value);
  } catch (err) {
    console.error(`❌ ${err.name}: ${err.message}`);
  } finally {
    console.log("Finished error demonstration.\n");
  }
}
// TODO: Create a collection of helper functions for string manipulation 
const stringHelpers = {
  capitalize: str => str.charAt(0).toUpperCase() + str.slice(1),
  reverse: str => str.split("").reverse().join(""),
  toSnakeCase: str => str.replace(/\s+/g, "_").toLowerCase(),
};

// TODO: Create helper functions for array operations
const arrayHelpers = {
  getUnique: arr => [...new Set(arr)],
  sum: arr => arr.reduce((a, b) => a + b, 0),
  average: arr => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0
};