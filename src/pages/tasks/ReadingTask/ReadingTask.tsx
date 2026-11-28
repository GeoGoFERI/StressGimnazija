import { useState } from "react";
import ChoiceQuestions from "../../../components/task/ChoiceQuestions";
import HighlightedText from "../../../components/task/HighlightedText";
import TaskHeader from "../../../components/task/TaskHeader";
import { choiceAttempt, type TaskProps } from "../types";
import "./ReadingTask.css";

// Bralno razumevanje: besedilo v kartici, vprašanja pod njim
function ReadingTask({ step, task, onFinish, onBack }: TaskProps<"reading">) {
	const [checked, setChecked] = useState(false);
	return (
		<main className="task reading-task">
			<TaskHeader
				title={step.labelSl}
				done={checked ? task.questions.length : 0}
				total={task.questions.length}
				onBack={onBack}
			/>
			<ChoiceQuestions
				taskType="reading"
				questions={task.questions}
				onCheck={() => setChecked(true)}
				onFinish={({ firstTryCorrect, total }) =>
					onFinish(choiceAttempt(firstTryCorrect, total))
				}
			>
				<article className="task-card reading-task__text">
					<h2 className="reading-task__title">{task.title}</h2>
					<HighlightedText text={task.text} />
				</article>
				<h2 className="reading-task__questions">Vprašanja</h2>
			</ChoiceQuestions>
		</main>
	);
}

export default ReadingTask;
