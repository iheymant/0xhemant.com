import { readFileSync, writeFileSync } from "node:fs";

export function bundleCss() {
  const index = readFileSync("css/index.css", "utf8");
  const files = [...index.matchAll(/@import\s+"\/([^"]+)"/g)].map((match) => match[1]);
  const styles = files.map((file) => readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim());
  writeFileSync("css/main.css", `${styles.join("\n\n")}\n`);
}
