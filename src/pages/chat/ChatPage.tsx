import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import Tobi from "../../components/mascot/Tobi";
import { RewardIcon } from "../../components/RewardIcon";
import { BackIcon } from "../../components/task/TaskHeader";
import { UNLOCK_ALL } from "../../config";
import { chatScenariosById } from "../../data/chat-scenarios";
import { missions, missionsById } from "../../data/missions";
import { CHAT_STEP_KEY, getMissionStatus } from "../../game/mastery";
import { useProgress } from "../../hooks/useProgress";
import { useStepSave } from "../../hooks/useStepSave";
import {
	MAX_CHAT_STUDENT_TURNS,
	type ChatMessage,
	type ChatResponse,
	type ChatScenario,
} from "../../models/ai";
import { AiError, sendChatTurn } from "../../services/ai";
import { plural } from "../../utils/plural";
import "../../components/task/Task.css";
import "./ChatPage.css";

const REGISTER_LABELS: Record<ChatScenario["register"], string> = {
	formal: "formalno",
	neutral: "nevtralno",
	informal: "sproščeno",
};

// Točnost pogovora: 0,8, če je bil cilj dosežen v 10 sporočilih, sicer 0,5
function chatAccuracy(result: ChatResponse, turns: number): number {
	const goalMet = result.goalMet ?? turns < MAX_CHAT_STUDENT_TURNS;
	return goalMet && turns <= MAX_CHAT_STUDENT_TURNS ? 0.8 : 0.5;
}

function ChatResultSave({
	missionId,
	accuracy,
	items,
}: {
	missionId: string;
	accuracy: number;
	items: number;
}) {
	const { saveStep } = useProgress();
	const { status, savedResult, save, retry } = useStepSave(
		{ accuracy, items, reviewPhraseIds: [] },
		(attempt, attemptId) =>
			saveStep(missionId, CHAT_STEP_KEY, attempt, attemptId),
	);
	useEffect(() => {
		void save();
	}, [save]);
	if (status === "saving")
		return <p role="status">Shranjevanje rezultata …</p>;
	if (status === "error") {
		return (
			<div role="alert">
				<p>Rezultata ni bilo mogoče shraniti.</p>
				<button
					type="button"
					className="task-secondary"
					data-ui-sound
					onClick={() => void retry()}
				>
					Poskusi znova
				</button>
			</div>
		);
	}
	return savedResult ? (
		<p className="chat__saved">
			<RewardIcon kind="shell" /> +
			{plural(savedResult.shellsGained, [
				"školjka",
				"školjki",
				"školjke",
				"školjk",
			])}{" "}
			· šteje za interakcijo
		</p>
	) : null;
}

// Pogovor z AI v vlogi (bonus pri misijah 5, 6, 9 in 12)
function ChatPage() {
	const { scenarioId = "" } = useParams();
	const navigate = useNavigate();
	const { user } = useProgress();
	const inputId = useId();
	const listRef = useRef<HTMLOListElement>(null);
	const [started, setStarted] = useState(false);
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [draft, setDraft] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [result, setResult] = useState<ChatResponse | null>(null);
	const [lastMock, setLastMock] = useState(false);

	useEffect(() => {
		listRef.current?.lastElementChild?.scrollIntoView({ block: "nearest" });
	}, [messages, loading]);

	const scenario = chatScenariosById.get(scenarioId);
	const mission = scenario ? missionsById.get(scenario.missionId) : undefined;
	if (!scenario || !mission || !user) return <Navigate to="/" replace />;
	if (
		getMissionStatus(
			missions,
			user.missionProgress,
			mission.id,
			UNLOCK_ALL,
		) === "locked"
	) {
		return <Navigate to="/" replace />;
	}

	const turns = messages.filter((message) => message.role === "user").length;
	const done = result !== null;

	async function send(nextMessages: ChatMessage[], finish = false) {
		setLoading(true);
		setError("");
		try {
			const response = await sendChatTurn({
				scenarioId,
				messages: nextMessages,
				...(finish ? { finish } : {}),
			});
			setMessages([
				...nextMessages,
				{ role: "assistant", content: response.reply },
			]);
			setLastMock(response.mock);
			if (response.done) setResult(response);
		} catch (caught) {
			setMessages(nextMessages);
			setError(
				caught instanceof AiError
					? caught.message
					: "Pogovor trenutno ni mogoč.",
			);
		} finally {
			setLoading(false);
		}
	}

	function submit(event: FormEvent) {
		event.preventDefault();
		const content = draft.trim();
		if (!content || loading || done || turns >= MAX_CHAT_STUDENT_TURNS)
			return;
		setDraft("");
		void send([...messages, { role: "user", content }]);
	}

	const header = (
		<header className="task-header">
			<button
				type="button"
				className="task-header__back"
				aria-label="Nazaj na misijo"
				data-ui-sound
				onClick={() => navigate(`/misija/${mission.id}`)}
			>
				<BackIcon />
			</button>
			<h1 className="chat__title">Bonus: pogovor</h1>
			{lastMock && (
				<span className="writing__mock chat__mock">
					Primer (AI ni nastavljen)
				</span>
			)}
		</header>
	);

	const card = (
		<section className="chat-card">
			<h2>{scenario.titleSl}</h2>
			<dl>
				<dt>AI je</dt>
				<dd>{scenario.aiRoleSl}</dd>
				<dt>Ti si</dt>
				<dd>{scenario.studentRoleSl}</dd>
				<dt>Cilj</dt>
				<dd>{scenario.goalSl}</dd>
				<dt>Register</dt>
				<dd>
					<b>{REGISTER_LABELS[scenario.register]}</b> –{" "}
					{scenario.registerHintSl}
				</dd>
			</dl>
		</section>
	);

	if (!started) {
		return (
			<main className="task chat">
				{header}
				{card}
				<p className="task-hint">
					Na voljo imaš največ {MAX_CHAT_STUDENT_TURNS} sporočil. Ne
					deli osebnih podatkov.
				</p>
				<div className="task-actions">
					<button
						type="button"
						className="task-primary"
						data-ui-sound
						onClick={() => setStarted(true)}
					>
						Začni pogovor
					</button>
				</div>
			</main>
		);
	}

	return (
		<main className="task chat">
			{header}
			<details className="chat__goal">
				<summary>Cilj: {scenario.goalSl}</summary>
				{card}
			</details>

			<ol ref={listRef} className="chat__messages" aria-live="polite">
				<li className="chat__bubble chat__bubble--ai" lang="en">
					{scenario.openingLine}
				</li>
				{messages.map((message, index) => (
					<li
						key={index}
						className={
							message.role === "user"
								? "chat__bubble chat__bubble--me"
								: "chat__bubble chat__bubble--ai"
						}
						lang="en"
					>
						<span className="sr-only">
							{message.role === "user" ? "Ti: " : "AI: "}
						</span>
						{message.content}
					</li>
				))}
				{loading && (
					<li
						className="chat__bubble chat__bubble--ai chat__typing"
						role="status"
					>
						piše …
					</li>
				)}
			</ol>

			{error && (
				<p className="auth-error" role="alert">
					{error}
				</p>
			)}

			{done ? (
				<section className="chat-feedback">
					<div className="chat-feedback__head">
						<Tobi
							mood={result.goalMet ? "cheer" : "encourage"}
							size={40}
						/>
						<h2>
							{result.goalMet
								? "Cilj dosežen!"
								: "Pogovor končan"}
						</h2>
					</div>
					{result.feedbackSl && (
						<dl>
							<dt>Register</dt>
							<dd>{result.feedbackSl.registerSl}</dd>
							<dt>Strategije pogovora</dt>
							<dd>{result.feedbackSl.strategiesSl}</dd>
							<dt>Nasvet</dt>
							<dd>{result.feedbackSl.tipSl}</dd>
						</dl>
					)}
					{result.mock ? (
						<p className="chat__saved">
							Rezultat ni shranjen, ker AI ni nastavljen.
						</p>
					) : (
						<ChatResultSave
							missionId={mission.id}
							accuracy={chatAccuracy(result, turns)}
							items={Math.max(1, turns)}
						/>
					)}
					<div className="task-actions">
						<button
							type="button"
							className="task-primary"
							data-ui-sound
							onClick={() => navigate(`/misija/${mission.id}`)}
						>
							Nazaj na misijo
						</button>
					</div>
				</section>
			) : (
				<>
					<form className="chat__form" onSubmit={submit}>
						<label htmlFor={inputId} className="sr-only">
							Tvoje sporočilo
						</label>
						<input
							id={inputId}
							lang="en"
							autoComplete="off"
							placeholder="Napiši sporočilo v angleščini …"
							value={draft}
							maxLength={600}
							disabled={loading}
							onChange={(event) => setDraft(event.target.value)}
						/>
						<button
							type="submit"
							className="chat__send"
							aria-label="Pošlji"
							disabled={loading || !draft.trim()}
						>
							<svg
								width="22"
								height="22"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.2"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d="M5 12h14M13 6l6 6-6 6" />
							</svg>
						</button>
					</form>
					<div className="chat__footer">
						<span>
							Tvoja sporočila: {turns}/{MAX_CHAT_STUDENT_TURNS}
						</span>
						<button
							type="button"
							className="task-secondary"
							data-ui-sound
							disabled={loading || turns === 0}
							onClick={() => void send(messages, true)}
						>
							Končaj pogovor
						</button>
					</div>
				</>
			)}
		</main>
	);
}

export default ChatPage;
