// Copy pictures from the shared content folder into the site (the bot writes them there).
import { cpSync, existsSync, rmSync } from "node:fs";
const from = new URL("../../content/uploads/", import.meta.url);
const to = new URL("../public/uploads/", import.meta.url);
rmSync(to, { recursive: true, force: true });
if (existsSync(from)) cpSync(from, to, { recursive: true });
console.log("uploads synced");
