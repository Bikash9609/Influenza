export function truncateToTwoDecimalPlaces(input: number | string): string {
  // Convert the input to a number if it's a string
  const numberValue = typeof input === 'string' ? parseFloat(input) : input;

  // Check if the input is a valid number
  if (isNaN(numberValue)) {
    return 'Invalid Number';
  }

  // Truncate to two decimal places without rounding
  const truncatedValue = Math.trunc(numberValue * 100) / 100;

  // Convert the result back to a string and return
  return truncatedValue.toString();
}
