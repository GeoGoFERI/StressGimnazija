import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import StepResult from "../../components/task/StepResult";
import TaskHeader from "../../components/task/TaskHeader";
import { missionsById } from "../../data/missions";
import { getNextStep } from "../../game/mastery";
import { useProgress } from "../../hooks/useProgress";
import type { Mission, MissionStep } from "../../models/mission";
import type { StepAttempt } from "../../services/progress";
import LinkersTask from "../tasks/LinkersTask/LinkersTask";
import MediationTask from "../tasks/MediationTask/MediationTask";
import PhrasesTask from "../tasks/PhrasesTask/PhrasesTask";
import ReadingTask from "../tasks/ReadingTask/ReadingTask";
import RegisterTask from "../tasks/RegisterTask/RegisterTask";
import UseOfEnglishTask from "../tasks/UseOfEnglishTask/UseOfEnglishTask";
import WritingTask from "../tasks/WritingTask/WritingTask";

interface StepViewProps {
	mission: Mission;
	step: MissionStep;
	onFinish: (attempt: StepAttempt, unsaved?: string) => void;
	onBack: () => void;
}

// Izbere komponento naloge glede na vrsto naloge koraka
function StepView({ mission, step, onFinish, onBack }: StepViewProps) {
	const task = step.task;
	const common = { mission, step, onFinish, onBack };
	switch (task.type) {
		case "reading":
			return <ReadingTask {...common} task={task} />;
		case "phrases":
			return <PhrasesTask {...common} task={task} />;
		case "useOfEnglish":
			return <UseOfEnglishTask {...common} task={task} />;
		case "register":
			return <RegisterTask {...common} task={task} />;
		case "linkers":
			return <LinkersTask {...common} task={task} />;
		case "mediation":
			return <MediationTask {...common} task={task} />;
		case "writing":
			return <WritingTask {...common} task={task} />;
		default:
			return (
				<main className="task">
					<TaskHeader
						title={step.labelSl}
						done={0}
						total={1}
						onBack={onBack}
					/>
					<section className="task-card">
						<p>Ta korak bo kmalu na voljo.</p>
					</section>
				</main>
			);
	}
}

// Korak misije: naloga, nato zaslon z rezultatom
function StepRoute() {
	const { missionId = "", stepId = "" } = useParams();
	const navigate = useNavigate();
	const { user } = useProgress();
	const [round, setRound] = useState(0);
	const [finished, setFinished] = useState<{
		attempt: StepAttempt;
		unsaved?: string;
	} | null>(null);
	const mission = missionsById.get(missionId);
	const step = mission?.steps.find((candidate) => candidate.id === stepId);
	if (!mission || !step) return <Navigate to="/" replace />;

	const backToMission = () => navigate(`/misija/${mission.id}`);

	if (finished) {
		// Naslednji korak izračunamo, kot da je ta korak že shranjen
		const progress = user?.missionProgress[mission.id];
		const next = getNextStep(mission, {
			steps: {
				...progress?.steps,
				[step.id]: {
					accuracy: finished.attempt.accuracy,
					items: finished.attempt.items,
					at: 0,
				},
			},
		});
		return (
			<StepResult
				key={round}
				missionId={mission.id}
				stepId={step.id}
				stepLabel={`${mission.title} · ${step.labelSl}`}
				attempt={finished.attempt}
				unsaved={finished.unsaved}
				nextLabel={next?.labelSl ?? null}
				onNext={() => {
					setFinished(null);
					setRound(round + 1);
					navigate(
						next ? `/misija/${mission.id}/korak/${next.id}` : "/",
					);
				}}
				onReplay={() => {
					setFinished(null);
					setRound(round + 1);
				}}
				onBack={backToMission}
			/>
		);
	}

	return (
		<StepView
			key={`${step.id}:${round}`}
			mission={mission}
			step={step}
			onFinish={(attempt, unsaved) => setFinished({ attempt, unsaved })}
			onBack={backToMission}
		/>
	);
}

export default StepRoute;
