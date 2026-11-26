import { mkdirSync, writeFileSync } from "node:fs";

const lineForYoungerSelf =
  "You will keep the chipped mug from that winter because throwing it away feels like pretending that winter never happened.";

const entryDir = "/output";
mkdirSync(entryDir, { recursive: true });
writeFileSync(`${entryDir}/entry.txt`, lineForYoungerSelf, "utf8");
