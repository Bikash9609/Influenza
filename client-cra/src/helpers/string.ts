export function sentenceCase(str: string) {
  // Convert camel case to spaced words
  str = str.replace(/([a-z])([A-Z])/g, '$1 $2');

  // Capitalize the first letter and convert the rest to lowercase
  str = str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  return str;
}
