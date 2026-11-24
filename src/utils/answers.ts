// Strpno primerjanje odgovorov: male črke, brez presledkov na robovih,
// en presledek med besedami, enotni opuščaji in brez končne pike.
export function normalizeAnswer(value: string): string {
	return value
		.toLowerCase()
		.replace(/[‘’ʼ`]/g, "'")
		.replace(/\s+/g, " ")
		.trim()
		.replace(/\.$/, "")
		.trim();
}

export function isAcceptedAnswer(
	input: string,
	accepted: readonly string[],
): boolean {
	const normalized = normalizeAnswer(input);
	if (!normalized) return false;
	return accepted.some((answer) => normalizeAnswer(answer) === normalized);
}
