import { access, copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// script for saving all openmojis used in src/ to public/openmoji
// emoji has to be written as openmoji("1F384") or "/openmoji/1F384.svg"

const projectRoot = fileURLToPath(new URL("../", import.meta.url));

const sourceFiles = (
	await readdir(path.join(projectRoot, "src"), { recursive: true })
).filter((file) => /\.(ts|tsx)$/.test(file));

const codes = new Set();

for (const file of sourceFiles) {
	const source = await readFile(path.join(projectRoot, "src", file), "utf8");

	for (const match of source.matchAll(
		/openmoji\("([A-F0-9-]+)"\)|\/openmoji\/([A-Za-z0-9-]+)\.svg/g,
	)) {
		codes.add(match[1] ?? match[2]);
	}
}

const sourceDirectory = path.join(
	projectRoot,
	"node_modules",
	"openmoji",
	"color",
	"svg",
);

const destinationDirectory = path.join(projectRoot, "public", "openmoji");

await mkdir(destinationDirectory, { recursive: true });

for (const code of codes) {
	const filename = `${code}.svg`;

	try {
		await copyFile(
			path.join(sourceDirectory, filename),
			path.join(destinationDirectory, filename),
		);
	} catch (error) {
		// lastne slike (npr. seashell.svg) niso v paketu, a so že v public/openmoji
		const kept = await access(
			path.join(destinationDirectory, filename),
		).then(
			() => true,
			() => false,
		);
		if (kept) continue;
		throw new Error(
			`Could not copy ${filename}. Check the installed OpenMoji package.`,
			{ cause: error },
		);
	}
}

console.log(`Copied ${codes.size} OpenMoji SVGs to public/openmoji.`);
