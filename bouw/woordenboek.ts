/** Leest de vertalingen (html/vertalingen/<taal>.json) en controleert of elke taal dezelfde sleutels heeft. */
import { readFileSync } from 'node:fs';
import type { Taal } from './talen.js';

export type Woordenboek = Readonly<Record<string, string>>;

export function leesWoordenboek(map: string, taal: Taal): Woordenboek {
  return JSON.parse(readFileSync(`${map}/${taal.code}.json`, 'utf-8')) as Woordenboek;
}

/** Stopt de bouw als een taal een sleutel mist of een sleutel te veel heeft. */
export function controleerZelfdeSleutels(woordenboeken: Map<Taal, Woordenboek>): void {
  const [eerste, ...andere] = [...woordenboeken.entries()];
  const verwacht = sorteerSleutels(eerste[1]);
  for (const [taal, woordenboek] of andere) {
    if (sorteerSleutels(woordenboek) !== verwacht) {
      throw new Error(`Vertalingen van "${taal.code}" hebben niet dezelfde sleutels als "${eerste[0].code}".`);
    }
  }
}

function sorteerSleutels(woordenboek: Woordenboek): string {
  return Object.keys(woordenboek).sort().join('\n');
}
