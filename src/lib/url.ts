// Buduje adres z uwzględnieniem podkatalogu (np. /demofrzyjer/ na GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function url(path = ''): string {
  return base + path.replace(/^\//, '');
}

// Czy tekst to brakująca informacja do uzupełnienia?
export function isTodo(value: string | undefined | null): boolean {
  return !value || value.startsWith('[DO UZUPEŁNIENIA');
}
