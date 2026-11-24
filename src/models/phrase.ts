export type PhraseKind =
	"collocation" | "phrasal-verb" | "idiom" | "word-family" | "register-pair";

export type FamilyPos =
	"glagol" | "samostalnik" | "pridevnik" | "prislov" | "nasprotje";

export interface Phrase {
	id: string; // kebab-case, globalno unikaten
	en: string;
	kind: PhraseKind;
	definition: string; // angleška razlaga, največ 90 znakov
	sl: string;
	example: string; // angleški stavek, ki vsebuje `form` (ali `en`)
	// natančna oblika v primeru, če se razlikuje od `en` (npr. "went viral")
	form?: string;
	family?: { word: string; pos: FamilyPos }[];
}

// Oblika besedne zveze, kot se pojavi v primeru
export function getPhraseForm(phrase: Phrase): string {
	return phrase.form ?? phrase.en;
}
