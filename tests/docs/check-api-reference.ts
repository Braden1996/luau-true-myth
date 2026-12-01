import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import {
  API_MODULES,
  PROSE_DIRECTORY,
  docsPath,
  SOURCE_DIRECTORY,
} from "../../packages/runtimes/docs/src/lib/api-reference.ts";

function publicFunctions(module: string): readonly string[] {
  const source = readFileSync(join(docsPath(SOURCE_DIRECTORY), `${module}.luau`), "utf8");
  return [...source.matchAll(/^function \w+[.:](\w+)/gmu)].map((match) => match[1] ?? "");
}

function requireProse(path: string): void {
  if (!existsSync(path)) {
    throw new Error(`Public API documentation is missing: ${path}`);
  }
}

for (const module of API_MODULES) {
  const prose = join(docsPath(PROSE_DIRECTORY), module);
  requireProse(`${prose}.md`);
  for (const name of publicFunctions(module)) {
    requireProse(join(prose, `${name}.md`));
  }
}
