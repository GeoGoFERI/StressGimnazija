import { useState } from "react";
import ChoiceQuestions from "../../../components/task/ChoiceQuestions";
import TaskHeader from "../../../components/task/TaskHeader";
import { choiceAttempt, type TaskProps } from "../types";
import "./MediationTask.css";

// Posredovanje: angleški vir razložiš slovenskemu bralcu
function MediationTask({
	step,
	task,
	onFinish,
	onBack,
}: TaskProps<"mediation">) {
	const [checked, setChecked] = useState(false);
	const [heading, ...body] = task.source.split("\n\n");
	const hasHeading = body.length > 0;
	return (
		<main className="task mediation-task">
			<TaskHeader
				title={step.labelSl}
				done={checked ? task.questions.length : 0}
				total={task.questions.length}
				onBack={onBack}
			/>
			<ChoiceQuestions
				taskType="mediation"
				questions={task.questions}
				onCheck={() => setChecked(true)}
				onFinish={({ firstTryCorrect, total }) =>
					onFinish(choiceAttempt(firstTryCorrect, total))
				}
			>
				<p className="mediation-task__reader">
					Za: <strong>{task.reader}</strong>
				</p>
				<p className="mediation-task__intro">
					Preberi angleško besedilo. Nato izberi, kako bi ga po
					slovensko razložil(a) temu bralcu: kaj je ključno in kaj
					lahko izpustiš.
				</p>
				<article className="task-card mediation-task__source" lang="en">
					{hasHeading && <h2>{heading}</h2>}
					{(hasHeading ? body : [heading]).map((paragraph, index) => (
						<p key={index}>{paragraph}</p>
					))}
				</article>
				<h2 className="mediation-task__questions">
					Kako bi to povedal(a)?
				</h2>
			</ChoiceQuestions>
		</main>
	);
}

export default MediationTask;
