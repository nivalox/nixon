import * as fs from "fs";
import { argv } from "process";

const pluginName = [...argv].pop();

if (fs.existsSync(`./plugins/${pluginName}/manifest.json`)) {
    throw new Error(`${pluginName} already exists!`);
}

fs.mkdirSync(`./plugins/${pluginName}/src`, { recursive: true });

fs.writeFileSync(
    `./plugins/${pluginName}/manifest.json`,
    JSON.stringify({
        name: pluginName,
        description: "",
        main: "src/index.ts",
        vendetta: {}
    }, null, 4) + "\n"
);

fs.writeFileSync(
    `./plugins/${pluginName}/src/index.ts`,
    "export default {\n    onLoad() {},\n    onUnload() {},\n};\n"
);
