import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router";
import Tobi from "../../components/mascot/Tobi";
import { Feedback } from "../../components/task/Feedback";
import { phrasesById } from "../../data/missions";
import { useFeedbackAudio } from "../../hooks/useFeedbackAudio";
import { useProgress } from "../../hooks/useProgress";
import {
	blankExample,
	countBoxes,
	isPhraseAnswerCorrect,
	selectDueReview,
} from "../../game/review";
import { getVisibleStreak } from "../../game/streak";
import { getPhraseForm } from "../../models/phrase";
import type { User } from "../../models/user";
import type { ReviewAnswer, SaveReviewResult } from "../../services/progress";
import { addDays, daysBetween, getLocalDay } from "../../utils/date";
import { plural } from "../../utils/plural";
import "./ReviewPage.css";

const WEEK_DAYS = ["pon", "tor", "sre", "čet", "pet", "sob", "ned"];
const SECONDS_PER_PHRASE = 15;

// Teden od ponedeljka do nedelje; obarvani so dnevi v trenutnem nizu
function WeekDots({ user, today }: { user: User; today: string }) {
	const count = getVisibleStreak(user.streak, today);
	const weekday = (new Date(`${today}T12:00:00Z`).getUTCDay() + 6) % 7;
	const monday = addDays(today, -weekday);
	return (
		<ol className="week-dots" aria-label="Ta teden">
			{WEEK_DAYS.map((label, index) => {
				const day = addDays(monday, index);
				const inStreak =
					count > 0 &&
					day <= user.streak.lastDay &&
					daysBetween(day, user.streak.lastDay) < count;
				const isToday = day === today;
				let className = "week-dots__dot";
				if (inStreak) className += " week-dots__dot--done";
				if (isToday) className += " week-dots__dot--today";
				return (
					<li key={label}>
						<span className={className} aria-hidden="true" />
						{isToday ? <b>{label}</b> : label}
						<span className="sr-only">
							{inStreak ? " opravljeno" : ""}
						</span>
					</li>
				);
			})}
		</ol>
	);
}

function ReviewSession({
	phraseIds,
	onDone,
}: {
	phraseIds: string[];
	onDone: (answers: ReviewAnswer[]) => void;
}) {
	const inputId = useId();
	const { play } = useFeedbackAudio();
	const [index, setIndex] = useState(0);
	const [typed, setTyped] = useState("");
	const [verdict, setVerdict] = useState<{
		correct: boolean;
		shown: boolean;
	} | null>(null);
	const [answers, setAnswers] = useState<ReviewAnswer[]>([]);
	const phrase = phrasesById.get(phraseIds[index])!;
	const isLast = index === phraseIds.length - 1;

	function answer(correct: boolean, shown: boolean) {
		setVerdict({ correct, shown });
		setAnswers((previous) => [
			...previous,
			{ phraseId: phrase.id, correct },
		]);
		play(correct);
	}

	function check(event: FormEvent) {
		event.preventDefault();
		if (verdict || !typed.trim()) return;
		answer(isPhraseAnswerCorrect(typed, phrase), false);
	}

	function next() {
		if (isLast) {
			onDone(answers);
			return;
		}
		setIndex(index + 1);
		setTyped("");
		setVerdict(null);
	}

	return (
		<div className="review-card" key={phrase.id}>
			<p className="review-card__count">
				Napiši angleško · {index + 1}/{phraseIds.length}
			</p>
			<p className="review-card__sl">{phrase.sl}</p>
			<p className="review-card__example" lang="en">
				{blankExample(phrase)}
			</p>
			<form onSubmit={check}>
				<label htmlFor={inputId}>Tvoj odgovor</label>
				<input
					id={inputId}
					lang="en"
					autoComplete="off"
					autoCapitalize="off"
					spellCheck={false}
					value={typed}
					readOnly={verdict !== null}
					onChange={(event) => setTyped(event.target.value)}
				/>
				{verdict === null && (
					<div className="review-card__actions">
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							onClick={() => answer(false, true)}
						>
							Pokaži odgovor
						</button>
						<button
							type="submit"
							className="task-primary"
							disabled={!typed.trim()}
						>
							Preveri
						</button>
					</div>
				)}
			</form>
			{verdict && (
				<>
					<Feedback correct={verdict.correct}>
						<span>
							{verdict.shown
								? "Odgovor: "
								: verdict.correct
									? ""
									: "Pravilno: "}
							{(!verdict.correct || verdict.shown) && (
								<>
									<b lang="en">{getPhraseForm(phrase)}</b>.
								</>
							)}
							{verdict.correct
								? " Fraza gre v naslednji predal."
								: " Fraza se vrne na danes."}
						</span>
					</Feedback>
					<button
						type="button"
						className="task-primary review-card__next"
						data-ui-sound
						onClick={next}
						autoFocus
					>
						{isLast ? "Zaključi ponavljanje" : "Naslednja fraza"}
					</button>
				</>
			)}
		</div>
	);
}

// Dnevno ponavljanje fraz z razmaknjenim ponavljanjem
function ReviewPage({ user }: { user: User }) {
	const { saveReview } = useProgress();
	const [today] = useState(() => getLocalDay());
	// seja se izbere enkrat, da se med shranjevanjem ne spremeni
	const [due] = useState(() => selectDueReview(user.review, today));
	const [running, setRunning] = useState(false);
	const [saved, setSaved] = useState<SaveReviewResult | null>(null);
	const [saveState, setSaveState] = useState<"idle" | "saving" | "error">(
		"idle",
	);
	const [pending, setPending] = useState<{
		answers: ReviewAnswer[];
		attemptId: string;
	} | null>(null);
	const boxes = countBoxes(user.review, today);
	const streak = getVisibleStreak(user.streak, today);
	const minutes = Math.max(
		1,
		Math.ceil((due.length * SECONDS_PER_PHRASE) / 60),
	);

	async function save(answers: ReviewAnswer[], attemptId: string) {
		setPending({ answers, attemptId });
		setSaveState("saving");
		try {
			setSaved(await saveReview(answers, attemptId));
			setSaveState("idle");
			setRunning(false);
		} catch {
			setSaveState("error");
		}
	}

	return (
		<main className="review-page task">
			<h1 className="review-page__title">Ponavljanje</h1>

			<section className="streak-card">
				<div className="streak-card__head">
					<Tobi mood={streak > 0 ? "cheer" : "encourage"} size={48} />
					<div>
						<p className="streak-card__count">
							{plural(streak, ["dan", "dneva", "dnevi", "dni"])}{" "}
							zapored
						</p>
						<p className="streak-card__hint">
							{user.streak.lastDay === today
								? "Za danes je niz podaljšan."
								: "Reši korak misije ali ponavljanje, da podaljšaš niz."}
						</p>
					</div>
				</div>
				<WeekDots user={user} today={today} />
			</section>

			{saved ? (
				<section className="review-today review-today--done">
					<h2>Ponavljanje končano</h2>
					<p>
						Pravilno: {saved.correct} / {saved.total}
					</p>
					<Link
						to="/"
						className="task-primary review-page__link"
						data-ui-sound
					>
						Nazaj na misije
					</Link>
				</section>
			) : due.length === 0 ? (
				<section className="review-empty">
					<Tobi mood="happy" size={64} />
					<div>
						<h2>Danes ni fraz za ponavljanje</h2>
						<p>
							Nove fraze pridejo sem, ko jih zgrešiš ali označiš
							»Še vadim«.
						</p>
					</div>
				</section>
			) : (
				<section className="review-today">
					<div className="review-today__head">
						<h2>
							Danes:{" "}
							{plural(due.length, [
								"fraza",
								"frazi",
								"fraze",
								"fraz",
							])}
						</h2>
						<span>~{minutes} min</span>
					</div>
					{running ? (
						<ReviewSession
							phraseIds={due}
							onDone={(answers) =>
								void save(answers, crypto.randomUUID())
							}
						/>
					) : (
						<button
							type="button"
							className="task-primary review-today__start"
							data-ui-sound
							onClick={() => setRunning(true)}
						>
							Začni ponavljanje
						</button>
					)}
					{saveState === "saving" && (
						<p role="status">Shranjevanje …</p>
					)}
					{saveState === "error" && pending && (
						<div role="alert">
							<p>Ponavljanja ni bilo mogoče shraniti.</p>
							<button
								type="button"
								className="task-secondary"
								data-ui-sound
								onClick={() =>
									void save(
										pending.answers,
										pending.attemptId,
									)
								}
							>
								Poskusi znova
							</button>
						</div>
					)}
				</section>
			)}

			<section className="review-boxes">
				<h2>Kdaj se fraze vrnejo</h2>
				<ul>
					<li className="review-boxes__today">
						<b>{boxes.today}</b>danes
					</li>
					<li className="review-boxes__1">
						<b>{boxes.in1}</b>čez 1 dan
					</li>
					<li className="review-boxes__3">
						<b>{boxes.in3}</b>čez 3 dni
					</li>
					<li className="review-boxes__7">
						<b>{boxes.in7}</b>čez 7 dni
					</li>
				</ul>
				<p>
					Pravilen odgovor premakne frazo v naslednji predal, napačen
					jo vrne na danes. Usvojenih fraz: {boxes.mastered}.
				</p>
			</section>
		</main>
	);
}

export default ReviewPage;
