import { PHRASE_KIND_LABELS } from "../../data/labels";
import { useWeeklyPhrase } from "../../hooks/useWeeklyPhrase";
import "./WeeklyPhraseCard.css";

// Fraza tedna v stranskem stolpcu zemljevida misij
export default function WeeklyPhraseCard() {
	const { phrase, dateLabel } = useWeeklyPhrase();
	return (
		<section
			className="weekly-phrase"
			aria-labelledby="weekly-phrase-title"
		>
			<h2 id="weekly-phrase-title" className="weekly-phrase__label">
				Fraza tedna <span>{dateLabel}</span>
			</h2>
			<p className="weekly-phrase__en" lang="en">
				{phrase.en}
			</p>
			<p className="weekly-phrase__kind">
				{PHRASE_KIND_LABELS[phrase.kind]}
			</p>
			<p className="weekly-phrase__sl">{phrase.sl}</p>
			<p className="weekly-phrase__example" lang="en">
				{phrase.example}
			</p>
		</section>
	);
}
