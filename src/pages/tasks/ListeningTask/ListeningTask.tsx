import { useCallback, useState } from "react";
import ListeningPlayer, {
	type ListeningMode,
} from "../../../components/listening/ListeningPlayer";
import Transcript from "../../../components/listening/Transcript";
import ChoiceQuestions from "../../../components/task/ChoiceQuestions";
import TaskHeader from "../../../components/task/TaskHeader";
import { recordingsById } from "../../../data/listening";
import { choiceAttempt, type TaskProps } from "../types";
import "./ListeningTask.css";

// Slušno razumevanje; brez posnetkov se naloga reši kot branje prepisa
function ListeningTask({
	step,
	task,
	onFinish,
	onBack,
}: TaskProps<"listening">) {
	const recording = recordingsById.get(task.recordingId);
	const [mode, setMode] = useState<ListeningMode>("matura");
	const [slow, setSlow] = useState(false);
	const [available, setAvailable] = useState<boolean | null>(null);
	const [checked, setChecked] = useState(false);
	const handleStatus = useCallback(
		(ready: boolean) => setAvailable(ready),
		[],
	);

	if (!recording) {
		return (
			<main className="task">
				<TaskHeader
					title={step.labelSl}
					done={0}
					total={task.questions.length}
					onBack={onBack}
				/>
				<p className="task-card">Posnetek ne obstaja.</p>
			</main>
		);
	}

	return (
		<main className="task listening-task">
			<TaskHeader
				title={step.labelSl}
				done={checked ? task.questions.length : 0}
				total={task.questions.length}
				onBack={onBack}
			/>
			<ChoiceQuestions
				taskType="listening"
				questions={task.questions}
				onCheck={() => setChecked(true)}
				onFinish={({ firstTryCorrect, total }) =>
					onFinish(choiceAttempt(firstTryCorrect, total))
				}
				afterCheck={
					mode === "vaja" && available ? (
						<details
							className="task-card listening-task__transcript"
							open
						>
							<summary>Prepis posnetka</summary>
							<Transcript recording={recording} />
						</details>
					) : null
				}
			>
				<ListeningPlayer
					recording={recording}
					mode={mode}
					slow={slow}
					onModeChange={setMode}
					onSlowChange={setSlow}
					onStatus={handleStatus}
				/>
				{available === false && (
					<section className="task-card listening-task__fallback">
						<h2>Prepis</h2>
						<Transcript recording={recording} />
					</section>
				)}
				<p className="listening-task__hint">
					{mode === "matura"
						? "Matura način: posnetek lahko predvajaš dvakrat, prepisa ni."
						: "Vaja: predvajaš lahko poljubno krat, prepis se odklene po preverjanju."}
				</p>
				<h2 className="listening-task__questions">Vprašanja</h2>
			</ChoiceQuestions>
		</main>
	);
}

export default ListeningTask;
