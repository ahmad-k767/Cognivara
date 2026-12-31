
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const inputDir = path.resolve("public/images/originals");
const outputDir = path.resolve("public/images/optimized");

await fs.mkdir(outputDir, { recursive: true });

const files = await fs.readdir(inputDir);

for (const file of files) {
  if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;

  const input = path.join(inputDir, file);
  const output = path.join(
    outputDir,
    `${path.parse(file).name}.webp`
  );

  await sharp(input)
    .resize({
      width: 1200,
      height: 900,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toFile(output);

  console.log(`Optimized: ${file}`);
}

console.log("Image optimization completed.");
