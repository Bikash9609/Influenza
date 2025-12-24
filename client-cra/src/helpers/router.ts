export function withSlashPrefix(path: string) {
  return path.startsWith('/') ? path : `/${path}`;
}

export function openNewTab(url: string) {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';

  const event = new MouseEvent('click', {
    view: window,
    bubbles: true,
    cancelable: true,
    button: 0,
  });

  anchor.dispatchEvent(event);
}
