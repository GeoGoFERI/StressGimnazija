import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// Izgovorjava fraz: public/audio/phrase/<id>.mp3
const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2"; // Alice, britanski naglas (kot en-GB nadomestek)
const MODEL_ID = "eleven_v4";
const OUTPUT_FORMAT = "mp3_44100_128";
// Skupni proračun za vse posnetke v manifestu (fraze in slušni posnetki)
const CHARACTER_BUDGET = 9500;

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const audioDirectory = path.join(projectRoot, "public/audio");
const manifestFile = path.join(projectRoot, "scripts/audio-manifest.json");

const sourceImports = registerHooks({
	resolve(specifier, context, nextResolve) {
		if (specifier.startsWith(".") && !path.extname(specifier)) {
			return nextResolve(`${specifier}.ts`, context);
		}
		return nextResolve(specifier, context);
	},
});
let allPhrases, getSpokenPhrase;
try {
	({ allPhrases } = await import("../src/data/missions/index.ts"));
	({ getSpokenPhrase } = await import("../src/models/phrase.ts"));
} finally {
	sourceImports.deregister();
}

const recordings = allPhrases.map((phrase) => ({
	id: `phrase/${phrase.id}`,
	text: getSpokenPhrase(phrase),
}));

function recordingSettings(recording) {
	return {
		text: recording.text,
		voiceId: VOICE_ID,
		modelId: MODEL_ID,
		outputFormat: OUTPUT_FORMAT,
	};
}

async function generateAudio(recording, apiKey) {
	const response = await fetch(
		`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=${OUTPUT_FORMAT}`,
		{
			method: "POST",
			headers: {
				"xi-api-key": apiKey,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ text: recording.text, model_id: MODEL_ID }),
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

async function main() {
	const { values } = parseArgs({
		options: {
			phrase: { type: "string" },
			all: { type: "boolean" },
			force: { type: "boolean" },
			check: { type: "boolean" },
		},
	});
	if (values.phrase !== undefined && values.all) {
		throw new Error("Use only one of --phrase <id> or --all.");
	}
	if (values.force && (values.check || (!values.phrase && !values.all))) {
		throw new Error(
			"Use --force with --phrase <id> or --all, without --check.",
		);
	}
	const selected =
		values.phrase !== undefined
			? recordings.filter(
					(recording) => recording.id === `phrase/${values.phrase}`,
				)
			: recordings;
	if (selected.length === 0)
		throw new Error(`Unknown phrase: ${values.phrase}`);

	let manifest = {};
	try {
		if (existsSync(manifestFile)) {
			manifest = JSON.parse(await readFile(manifestFile, "utf8"));
		}
	} catch (error) {
		throw new Error(`Cannot read audio manifest: ${error.message}`, {
			cause: error,
		});
	}
	const missing = [];
	const outdated = [];
	for (const recording of selected) {
		if (!existsSync(path.join(audioDirectory, `${recording.id}.mp3`))) {
			missing.push(recording);
		} else {
			const expected = recordingSettings(recording);
			if (
				!Object.entries(expected).every(
					([key, value]) => manifest[recording.id]?.[key] === value,
				)
			) {
				outdated.push(recording);
			}
		}
	}
	const spent = Object.values(manifest).reduce(
		(sum, entry) => sum + (entry.text?.length ?? 0),
		0,
	);
	const pending = values.force ? selected : missing;
	const characters = pending.reduce(
		(sum, recording) => sum + recording.text.length,
		0,
	);

	if (values.check) {
		console.log(
			`Phrases: ${selected.length - missing.length - outdated.length} up to date, ${outdated.length} outdated, ${missing.length} missing.`,
		);
		if (missing.length)
			console.log(
				`Missing: ${missing.map((recording) => recording.id).join(", ")}`,
			);
		if (outdated.length)
			console.log(
				`Outdated: ${outdated.map((recording) => recording.id).join(", ")}`,
			);
		console.log(
			`Characters to generate: ${characters}; already in manifest: ${spent}; budget ${CHARACTER_BUDGET}.`,
		);
		if (missing.length || outdated.length) process.exitCode = 1;
		return;
	}
	if (outdated.length && !values.force) {
		console.log(
			`Skipping ${outdated.length} outdated phrases. Replace them with --phrase <id> --force or --all --force.`,
		);
	}
	if (pending.length === 0) {
		console.log(
			`Generated 0 phrases; skipped ${selected.length} existing phrases.`,
		);
		return;
	}
	if (spent + characters > CHARACTER_BUDGET) {
		throw new Error(
			`Refusing to generate ${characters} characters: ${spent} already used, budget ${CHARACTER_BUDGET}.`,
		);
	}

	const envFile = path.join(projectRoot, ".env.local");
	if (existsSync(envFile)) process.loadEnvFile(envFile);
	const apiKey = process.env.ELEVENLABS_API_KEY;
	if (!apiKey)
		throw new Error(
			"Set ELEVENLABS_API_KEY in .env.local or the environment.",
		);

	console.log(
		`Generating ${pending.length} phrases (${characters} characters)...`,
	);
	let generated = 0;
	for (const recording of pending) {
		try {
			const audio = await generateAudio(recording, apiKey);
			const audioFile = path.join(audioDirectory, `${recording.id}.mp3`);
			await mkdir(path.dirname(audioFile), { recursive: true });
			await writeFile(audioFile, audio);
			manifest[recording.id] = recordingSettings(recording);
			const sorted = Object.fromEntries(
				Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
			);
			await writeFile(
				manifestFile,
				`${JSON.stringify(sorted, null, "\t")}\n`,
			);
			generated++;
			console.log(
				`  ${generated}/${pending.length} ${recording.id} (${recording.text})`,
			);
		} catch (error) {
			throw new Error(
				`Failed to generate "${recording.id}" after ${generated} completed phrases: ${error.message}`,
				{ cause: error },
			);
		}
	}
	console.log(`Generated ${generated} phrases in public/audio/phrase.`);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
