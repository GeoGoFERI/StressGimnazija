import type { ReactNode } from "react";
import "./Task.css";

// Pravilno / napačno vedno z ikono in besedilom, ne samo z barvo
export function Verdict({ correct }: { correct: boolean }) {
	return (
		<span className="task-verdict">
			<span aria-hidden="true">{correct ? "✓" : "✗"}</span>
			{correct ? "Pravilno." : "Ni pravilno."}
		</span>
	);
}

export function Feedback({
	correct,
	children,
}: {
	correct: boolean;
	children?: ReactNode;
}) {
	return (
		<div
			className={`task-feedback task-feedback--${correct ? "correct" : "wrong"}`}
			role="status"
		>
			<Verdict correct={correct} />
			{children}
		</div>
	);
}
