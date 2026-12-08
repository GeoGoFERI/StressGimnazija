function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Poišče odlomek v besedilu; če se začne ali konča s črko ali številko,
// ima prednost ujemanje cele besede (da »i« ne najde črke v »Hi«).
export function findSpan(text: string, span: string, from = 0): number {
	if (!span) return -1;
	const before = /^[\p{L}\p{N}]/u.test(span) ? "(?<![\\p{L}\\p{N}'’])" : "";
	const after = /[\p{L}\p{N}]$/u.test(span) ? "(?![\\p{L}\\p{N}'’])" : "";
	const pattern = new RegExp(`${before}${escapeRegExp(span)}${after}`, "gu");
	pattern.lastIndex = from;
	const match = pattern.exec(text);
	return match ? match.index : text.indexOf(span, from);
}
