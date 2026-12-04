import { cpSync, readdirSync, existsSync } from "fs";

cpSync("./index.html", "./dist/index.html");
cpSync("./README.md", "./dist/README.md");

// sanity check
for (const p of readdirSync("./plugins")) {
    if (!existsSync(`./dist/${p}/manifest.json`)) {
        console.warn(`Warning: ${p} has no built manifest`);
    }
}
