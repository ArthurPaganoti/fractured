import { readdir, readFile, rm, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { transform } from "@svgr/core";

const iconsDirectory = path.resolve(import.meta.dirname, "../../src/icons");
const sourceDirectory = path.join(iconsDirectory, "svg");
const outputDirectory = path.join(iconsDirectory, "generated");

const template = (variables, { tpl: templateTag }) => templateTag`
import type { SVGProps } from "react";

export default function ${variables.componentName}(props: SVGProps<SVGSVGElement>) {
  return ${variables.jsx};
}
`;

const optimizerSettings = {
  plugins: [
    { name: "preset-default" },
    { name: "removeTitle" },
    { name: "removeXMLNS" },
    { name: "removeAttrs", params: { attrs: ["role"] } },
  ],
};

function toComponentName(fileName) {
  const words = path.basename(fileName, ".svg").split("-");
  return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join("") + "Icon";
}

async function generateIcon(fileName) {
  const source = await readFile(path.join(sourceDirectory, fileName), "utf8");
  const componentName = toComponentName(fileName);
  const code = await transform(
    source,
    {
      plugins: ["@svgr/plugin-svgo", "@svgr/plugin-jsx"],
      typescript: true,
      expandProps: "end",
      svgProps: { fill: "currentColor" },
      svgoConfig: optimizerSettings,
      template,
    },
    { componentName },
  );
  const output = code.replaceAll(/\bprops\b/g, "properties").replace(";\nexport", ";\n\nexport");
  await writeFile(path.join(outputDirectory, `${componentName}.tsx`), output);
  return componentName;
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
const sourceFiles = (await readdir(sourceDirectory)).filter((fileName) =>
  fileName.endsWith(".svg"),
);
const componentNames = await Promise.all(sourceFiles.map(generateIcon));
console.log(`Generated ${componentNames.length} icons`);
