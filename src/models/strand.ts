export type Strand =
	"sprejemanje" | "tvorjenje" | "interakcija" | "posredovanje" | "jezik";
export type Band = "B1" | "B2" | "C1";

export const STRANDS: readonly Strand[] = [
	"sprejemanje",
	"tvorjenje",
	"interakcija",
	"posredovanje",
	"jezik",
];

export const STRAND_LABELS: Record<Strand, string> = {
	sprejemanje: "Sprejemanje",
	tvorjenje: "Tvorjenje",
	interakcija: "Interakcija",
	posredovanje: "Posredovanje",
	jezik: "Jezik",
};

export const BANDS: readonly Band[] = ["B1", "B2", "C1"];

export function bandRank(band: Band): number {
	return BANDS.indexOf(band);
}
