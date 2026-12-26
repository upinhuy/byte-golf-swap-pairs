import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).filter((file) => file.endsWith(".in"))[0];
writeFileSync(output + "/" + name.slice(0, -2) + "out", readFileSync(input + "/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
