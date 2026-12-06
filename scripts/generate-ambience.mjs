import { mkdir, writeFile } from "node:fs/promises";

// Sintetiziran šum kavarne (30 s, brez prenosov in licenc):
// filtriran rjavi šum + občasni tihi zvoki skodelic (dušeni sinusi 2–4 kHz).
const directory = new URL("../public/audio/ambience/", import.meta.url);
const sampleRate = 22050;
const seconds = 30;
const fadeSeconds = 1.5; // prekrivanje konca z začetkom za neopazno zanko
const total = Math.ceil((seconds + fadeSeconds) * sampleRate);

// Ponovljiv generator naključnih števil (mulberry32)
let seed = 20260727;
function random() {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const signal = new Float32Array(total);

// Rjavi šum (integriran beli šum z uhajanjem), nato nizko- in visokoprepustni filter
let brown = 0;
let low = 0;
let previousLow = 0;
let high = 0;
for (let i = 0; i < total; i++) {
	brown = brown * 0.995 + (random() * 2 - 1) * 0.06;
	low += 0.08 * (brown - low);
	high = 0.995 * (high + low - previousLow);
	previousLow = low;
	// počasno valovanje glasnosti, kot žamor ljudi
	const murmur =
		0.75 + 0.25 * Math.sin((2 * Math.PI * i) / (sampleRate * 3.7));
	signal[i] = high * murmur * 1.6;
}

// Tihi zvoki skodelic in žličk: 0–2 na sekundo
for (let second = 0; second < seconds + fadeSeconds; second++) {
	const clinks = Math.floor(random() * 3);
	for (let c = 0; c < clinks; c++) {
		const start = Math.floor((second + random()) * sampleRate);
		const frequency = 2000 + random() * 2000;
		const amplitude = 0.03 + random() * 0.05;
		const decay = 25 + random() * 30;
		const length = Math.floor(0.25 * sampleRate);
		for (let j = 0; j < length && start + j < total; j++) {
			const time = j / sampleRate;
			signal[start + j] +=
				amplitude *
				Math.exp(-time * decay) *
				(Math.sin(2 * Math.PI * frequency * time) +
					0.4 * Math.sin(2 * Math.PI * frequency * 1.51 * time));
		}
	}
}

// Zanka: zadnjih fadeSeconds prelijemo v začetek
const samples = seconds * sampleRate;
const fade = total - samples;
for (let i = 0; i < fade; i++) {
	const mix = i / fade;
	signal[i] = signal[i] * mix + signal[samples + i] * (1 - mix);
}

let peak = 0;
for (let i = 0; i < samples; i++) peak = Math.max(peak, Math.abs(signal[i]));
const gain = peak > 0 ? 0.8 / peak : 1;

const audio = Buffer.alloc(44 + samples * 2);
audio.write("RIFF", 0);
audio.writeUInt32LE(audio.length - 8, 4);
audio.write("WAVEfmt ", 8);
audio.writeUInt32LE(16, 16);
audio.writeUInt16LE(1, 20);
audio.writeUInt16LE(1, 22);
audio.writeUInt32LE(sampleRate, 24);
audio.writeUInt32LE(sampleRate * 2, 28);
audio.writeUInt16LE(2, 32);
audio.writeUInt16LE(16, 34);
audio.write("data", 36);
audio.writeUInt32LE(samples * 2, 40);
for (let i = 0; i < samples; i++) {
	const value = Math.max(-1, Math.min(1, signal[i] * gain));
	audio.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
}

await mkdir(directory, { recursive: true });
await writeFile(new URL("cafe.wav", directory), audio);
console.log(
	`Wrote public/audio/ambience/cafe.wav (${seconds} s, ${Math.round(audio.length / 1024)} KB).`,
);
