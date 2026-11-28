import { useState } from "react";
import ChoiceQuestions from "../../../components/task/ChoiceQuestions";
import TaskHeader from "../../../components/task/TaskHeader";
import { choiceAttempt, type TaskProps } from "../types";
import "./LinkersTask.css";

// Vezniki: izberi povezovalno besedo, ki se smiselno ujema s povedjo
function LinkersTask({ step, task, onFinish, onBack }: TaskProps<"linkers">) {
	const [checked, setChecked] = useState(false);
	return (
		<main className="task linkers-task">
			<TaskHeader
				title={`${step.labelSl}: vezniki`}
				done={checked ? task.items.length : 0}
				total={task.items.length}
				onBack={onBack}
			/>
			<ChoiceQuestions
				taskType="linkers"
				questions={task.items}
				onCheck={() => setChecked(true)}
				onFinish={({ firstTryCorrect, total }) =>
					onFinish(choiceAttempt(firstTryCorrect, total))
				}
			>
				<p className="linkers-task__intro">
					Izberi veznik, ki poved najbolje poveže. Pazi na pomen
					(nasprotje, vzrok, posledica, dodajanje) in na ločila.
				</p>
			</ChoiceQuestions>
		</main>
	);
}

export default LinkersTask;
