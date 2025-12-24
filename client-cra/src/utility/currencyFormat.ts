export function formatCurrency(amount?: string | null, currencyCode = 'USD') {
  // Convert the amount to a number
  const _amount = parseFloat(amount ?? '0');

  // Use the built-in Intl.NumberFormat API to format the currency
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: _amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });

  // Remove trailing zeroes and decimal point if the number has no fractional part
  let formattedCurrency = formatter.format(_amount);
  if (_amount % 1 === 0) {
    formattedCurrency = formattedCurrency.replace(/\.00$/, '');
  }

  // Return the formatted currency string
  return formattedCurrency;
}
