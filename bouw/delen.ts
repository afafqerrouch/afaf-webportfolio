/** Voegt gedeelde stukken HTML (html/delen/<naam>.html) in op de plaats van {{deel:naam}}. */
import { readFileSync } from 'node:fs';

const DEEL = /^[ \t]*\{\{deel:([\w-]+)\}\}\n?/gm;

export function voegDelenIn(sjabloon: string, map: string): string {
  return sjabloon.replace(DEEL, (_geheel, naam: string) => readFileSync(`${map}/${naam}.html`, 'utf-8'));
}
