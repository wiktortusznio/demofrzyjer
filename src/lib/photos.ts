import fs from 'node:fs';
import path from 'node:path';

// Sprawdza przy budowaniu strony, które zdjęcia zostały wgrane.
// Szuka w public/zdjecia/ oraz w public/ – w tej kolejności:
//   1. NAZWA-800.webp / NAZWA-1600.webp  (dwa rozmiary, najszybsze)
//   2. NAZWA.jpg / .jpeg / .png / .webp  (jeden plik)
const publicDir = path.join(process.cwd(), 'public');
const folders = ['zdjecia', ''];
const extensions = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];

const has = (rel: string) => fs.existsSync(path.join(publicDir, rel));
const join = (folder: string, file: string) => (folder ? `${folder}/${file}` : file);

export type FoundPhoto =
  | { exists: false }
  | { exists: true; src: string; srcset?: { path: string; width: number }[]; width: number };

export function findPhoto(name: string): FoundPhoto {
  for (const folder of folders) {
    const p800 = join(folder, `${name}-800.webp`);
    const p1600 = join(folder, `${name}-1600.webp`);
    if (has(p800) || has(p1600)) {
      const srcset = [has(p800) && { path: p800, width: 800 }, has(p1600) && { path: p1600, width: 1600 }].filter(Boolean) as {
        path: string;
        width: number;
      }[];
      return { exists: true, src: srcset[srcset.length - 1].path, srcset, width: srcset[srcset.length - 1].width };
    }
  }
  for (const folder of folders) {
    for (const ext of extensions) {
      const p = join(folder, `${name}.${ext}`);
      if (has(p)) return { exists: true, src: p, width: 800 };
    }
  }
  return { exists: false };
}

// Pojedynczy plik, np. obrazek podglądu linku (og.jpg). Akceptuje też "og.jpg.jpg".
export function findFile(candidates: string[]): string | null {
  for (const folder of folders) {
    for (const c of candidates) {
      const p = join(folder, c);
      if (has(p)) return p;
    }
  }
  return null;
}
