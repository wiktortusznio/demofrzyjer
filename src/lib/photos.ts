import fs from 'node:fs';
import path from 'node:path';

// Sprawdza przy budowaniu strony, czy zdjęcie zostało wgrane do public/zdjecia/.
// Wystarczy jeden plik (800 lub 1600 px) – drugi rozmiar jest opcjonalny.
const dir = path.join(process.cwd(), 'public', 'zdjecia');

export function photoFiles(name: string) {
  const has800 = fs.existsSync(path.join(dir, `${name}-800.webp`));
  const has1600 = fs.existsSync(path.join(dir, `${name}-1600.webp`));
  return { has800, has1600, exists: has800 || has1600 };
}

export function fileExists(file: string): boolean {
  return fs.existsSync(path.join(dir, file));
}
