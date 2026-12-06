import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// Posnetki za slušno razumevanje: ena datoteka mp3 na repliko,
// public/audio/listening/<recordingId>/<nn>.mp3
const MODEL_ID = "eleven_v4";
const OUTPUT_FORMAT = "mp3_44100_128";
const CHARACTER_BUDGET = 9500;

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const audioDirectory = path.join(projectRoot, "public/audio/listening");
const manifestFile = path.join(projectRoot, "scripts/audio-manifest.json");

const sourceImports = registerHooks({
	resolve(specifier, context, nextResolve) {
		if (specifier.startsWith(".") && !path.extname(specifier)) {
			return nextResolve(`${specifier}.ts`, context);
		}
		return nextResolve(specifier, context);
	},
});
let recordings;
try {
	({ recordings } = await import("../src/data/listening/index.ts"));
} finally {
	sourceImports.deregister();
}

function lineId(recordingId, index) {
	return `listening/${recordingId}/${String(index + 1).padStart(2, "0")}`;
}

function lineSettings(recording, line) {
	return {
		text: line.text,
		voiceId: recording.speakers[line.speaker].voiceId,
		modelId: MODEL_ID,
		outputFormat: OUTPUT_FORMAT,
	};
}

function loadApiKey() {
	const envFile = path.join(projectRoot, ".env.local");
	if (existsSync(envFile)) process.loadEnvFile(envFile);
	const apiKey = process.env.ELEVENLABS_API_KEY;
	if (!apiKey) {
		throw new Error(
			"Set ELEVENLABS_API_KEY in .env.local or the environment.",
		);
	}
	return apiKey;
}

// Izpiše glasove, katerih oznake se ujemajo z naglasom (ne porabi znakov)
async function listVoices(accent) {
	const apiKey = loadApiKey();
	const response = await fetch("https://api.elevenlabs.io/v1/voices", {
		headers: { "xi-api-key": apiKey },
		signal: AbortSignal.timeout(30_000),
	});
	if (!response.ok) {
		throw new Error(
			`ElevenLabs ${response.status}: ${await response.text()}`,
		);
	}
	const { voices } = await response.json();
	const needle = accent.toLowerCase();
	const matches = voices.filter((voice) =>
		JSON.stringify(voice.labels ?? {})
			.toLowerCase()
			.includes(needle),
	);
	console.log(
		`${matches.length} of ${voices.length} voices match "${accent}":`,
	);
	for (const voice of matches) {
		console.log(
			`  ${voice.name}  ${voice.voice_id}  ${JSON.stringify(voice.labels ?? {})}`,
		);
	}
}

async function generateAudio(settings, apiKey) {
	const response = await fetch(
		`https://api.elevenlabs.io/v1/text-to-speech/${settings.voiceId}?output_format=${OUTPUT_FORMAT}`,
		{
			method: "POST",
			headers: {
				"xi-api-key": apiKey,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ text: settings.text, model_id: MODEL_ID }),
			signal: AbortSignal.timeout(120_000),
		},
	);
	if (!response.ok) {
		throw new Error(
			`ElevenLabs ${response.status}: ${await response.text()}`,
		);
	}
	const audio = Buffer.from(await response.arrayBuffer());
	if (audio.length === 0) throw new Error("ElevenLabs returned empty audio.");
	return audio;
}

async function readManifest() {
	try {
		return existsSync(manifestFile)
			? JSON.parse(await readFile(manifestFile, "utf8"))
			: {};
	} catch (error) {
		throw new Error(`Cannot read audio manifest: ${error.message}`, {
			cause: error,
		});
	}
}

async function writeManifest(manifest) {
	const sorted = Object.fromEntries(
		Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
	);
	await writeFile(manifestFile, `${JSON.stringify(sorted, null, "\t")}\n`);
}

async function main() {
	const { values } = parseArgs({
		options: {
			check: { type: "boolean" },
			recording: { type: "string" },
			force: { type: "boolean" },
			"list-voices": { type: "string" },
		},
	});
	if (values["list-voices"] !== undefined) {
		await listVoices(values["list-voices"]);
		return;
	}
	if (values.force && values.check)
		throw new Error("Use --force without --check.");

	const selected =
		values.recording !== undefined
			? recordings.filter(
					(recording) => recording.id === values.recording,
				)
			: recordings;
	if (selected.length === 0)
		throw new Error(`Unknown recording: ${values.recording}`);

	const withoutVoice = selected.flatMap((recording) =>
		Object.entries(recording.speakers)
			.filter(([, speaker]) => !speaker.voiceId)
			.map(([key]) => `${recording.id}: ${key}`),
	);

	const manifest = await readManifest();
	const lines = selected.flatMap((recording) =>
		recording.lines.map((line, index) => ({
			id: lineId(recording.id, index),
			settings: lineSettings(recording, line),
		})),
	);
	const missing = lines.filter(
		(line) =>
			!existsSync(
				path.join(projectRoot, "public/audio", `${line.id}.mp3`),
			),
	);
	const outdated = lines.filter(
		(line) =>
			!missing.includes(line) &&
			!Object.entries(line.settings).every(
				([key, value]) => manifest[line.id]?.[key] === value,
			),
	);
	const pending = values.force ? lines : missing;
	const characters = pending.reduce(
		(sum, line) => sum + line.settings.text.length,
		0,
	);
	const totalCharacters = lines.reduce(
		(sum, line) => sum + line.settings.text.length,
		0,
	);

	if (values.check) {
		console.log(
			`Lines: ${lines.length - missing.length - outdated.length} up to date, ${outdated.length} outdated, ${missing.length} missing.`,
		);
		for (const recording of selected) {
			const own = (list) =>
				list.filter((line) =>
					line.id.startsWith(`listening/${recording.id}/`),
				);
			const recordingChars = recording.lines.reduce(
				(sum, line) => sum + line.text.length,
				0,
			);
			console.log(
				`  ${recording.id}: ${recording.lines.length} lines, ${recordingChars} characters, ${own(missing).length} missing, ${own(outdated).length} outdated`,
			);
		}
		console.log(`Total characters (all lines): ${totalCharacters}`);
		console.log(
			`Characters to generate (missing${values.force ? ", forced" : ""}): ${characters} of budget ${CHARACTER_BUDGET}`,
		);
		if (withoutVoice.length)
			console.log(`Speakers without voiceId: ${withoutVoice.join(", ")}`);
		if (missing.length || outdated.length || withoutVoice.length)
			process.exitCode = 1;
		return;
	}

	if (withoutVoice.length) {
		throw new Error(
			`Fill in voiceId for: ${withoutVoice.join(", ")} (src/data/listening/*.ts). Use --list-voices <accent> to find voices.`,
		);
	}
	if (outdated.length && !values.force) {
		console.log(
			`Skipping ${outdated.length} outdated lines. Regenerate them with --force.`,
		);
	}
	if (pending.length === 0) {
		console.log("Nothing to generate.");
		return;
	}
	if (characters > CHARACTER_BUDGET) {
		throw new Error(
			`Refusing to generate ${characters} characters (budget ${CHARACTER_BUDGET}).`,
		);
	}

	const apiKey = loadApiKey();
	console.log(
		`Generating ${pending.length} lines (${characters} characters)...`,
	);
	let generated = 0;
	for (const line of pending) {
		try {
			const audio = await generateAudio(line.settings, apiKey);
			const audioFile = path.join(
				projectRoot,
				"public/audio",
				`${line.id}.mp3`,
			);
			await mkdir(path.dirname(audioFile), { recursive: true });
			await writeFile(audioFile, audio);
			manifest[line.id] = line.settings;
			await writeManifest(manifest);
			generated++;
			console.log(`  ${generated}/${pending.length} ${line.id}`);
		} catch (error) {
			throw new Error(
				`Failed to generate "${line.id}" after ${generated} completed lines: ${error.message}`,
				{ cause: error },
			);
		}
	}
	console.log(
		`Generated ${generated} lines in ${path.relative(projectRoot, audioDirectory)}.`,
	);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
