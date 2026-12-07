import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";

const envFileUrl = new URL("../.env", import.meta.url);
const envFile = await readFile(envFileUrl, "utf8").catch(() => "");
const envFileValue = envFile.match(/^\s*WEB3FORMS_ACCESS_KEY\s*=\s*(.*?)\s*$/m)?.[1]
  ?.replace(/^(?:"(.*)"|'(.*)')$/, (_, doubleQuoted, singleQuoted) => doubleQuoted ?? singleQuoted)
  .trim();
const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim() || envFileValue;

if (!accessKey || /^(replace-with|your-|fake-)/i.test(accessKey)) {
  throw new Error(
    "Set a real WEB3FORMS_ACCESS_KEY in .env for local builds and in the Vercel project environment variables for deployments.",
  );
}

const distUrl = new URL("../dist/", import.meta.url);
await rm(distUrl, { recursive: true, force: true });
await mkdir(distUrl, { recursive: true });

for (const entry of ["index.html", "assets", "css", "js"]) {
  await cp(new URL(`../${entry}`, import.meta.url), new URL(`../dist/${entry}`, import.meta.url), {
    recursive: true,
  });
}

const outputUrl = new URL("../dist/js/web3forms-config.js", import.meta.url);
const output = `window.BH_WEB3FORMS_ACCESS_KEY = ${JSON.stringify(accessKey)};\n`;

await writeFile(outputUrl, output, { encoding: "utf8" });
console.log("Built the static site into dist with the Web3Forms browser config.");
