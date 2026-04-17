/**
 * Numeric constants for English conversion
 */
const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const TEENS = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

const MAX_LIMIT = 1000000;
const ERROR_MESSAGE = "Please enter a whole number between 1 and 999,999.";

/**
 * Helper function to format numbers up to 999
 */
const formatHundreds = (num) => {
  let str = "";

  if (num >= 100) {
    str += `${ONES[Math.floor(num / 100)]} hundred`;
    num %= 100;
    if (num > 0) str += " and ";
  }

  if (num >= 10 && num < 20) {
    str += TEENS[num - 10];
  } else {
    if (num >= 20) {
      str += TENS[Math.floor(num / 10)];
      const unit = ONES[num % 10];
      if (unit) str += `-${unit}`;
    } else if (num > 0) {
      str += ONES[num];
    }
  }
  return str;
};

/**
 * Main converter function
 * Handles validation and scale logic
 */
const converter = (num) => {
  // Check if the number is an integer, within the valid range
  if (!Number.isInteger(num) || num <= 0 || num >= MAX_LIMIT) {
    return ERROR_MESSAGE;
  }

  let result = "";
  const thousands = Math.floor(num / 1000);
  const remainder = num % 1000;

  if (thousands > 0) {
    result += `${formatHundreds(thousands)} thousand`;
    if (remainder > 0) {
      // Logic for adding 'and' or a comma
      result += remainder < 100 ? " and " : ", ";
    }
  }

  if (remainder > 0) {
    result += formatHundreds(remainder);
  }

  // Capitalize first letter and add period
  return result.charAt(0).toUpperCase() + result.slice(1) + ".";
};

export default converter;