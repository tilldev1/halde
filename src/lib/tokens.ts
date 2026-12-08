import { readFileSync } from "node:fs";
import path from "node:path";

export type Token = { name: string; value: string; description?: string };
export type TokenGroup = { id: string; tokens: Token[] };

const groupPattern = /\/\*\s*group:\s*([\w-]+)\s*\*\//;
const tokenPattern = /^\s*(--[\w-]+):\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/;

/**
 * Reads src/styles/tokens.css at build time, so /system always shows
 * the values the site really uses. There is no second list to keep in sync.
 */
export function readTokens(): TokenGroup[] {
  const file = readFileSync(path.join(process.cwd(), "src/styles/tokens.css"), "utf8");
  const groups: TokenGroup[] = [];

  for (const line of file.split("\n")) {
    const group = line.match(groupPattern);
    if (group) {
      groups.push({ id: group[1], tokens: [] });
      continue;
    }
    const token = line.match(tokenPattern);
    if (token && groups.length > 0) {
      groups[groups.length - 1].tokens.push({
        name: token[1],
        value: token[2].trim(),
        description: token[3],
      });
    }
  }

  return groups;
}

export function getGroup(groups: TokenGroup[], id: string): Token[] {
  return groups.find((group) => group.id === id)?.tokens ?? [];
}
