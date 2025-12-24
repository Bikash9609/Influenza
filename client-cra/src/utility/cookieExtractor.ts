export function extractTokenFromCookie(cookieString: string) {
  const regex = /token=([^;]*)/g;
  let match = regex.exec(cookieString);
  while (match !== null) {
    const token = match[1].trim();
    if (token !== 'undefined' && token !== 'null') {
      return token;
    }
    match = regex.exec(cookieString);
  }
  return null;
}
