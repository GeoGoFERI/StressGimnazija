import "./Task.css";

interface TaskHeaderProps {
	title: string;
	done: number;
	total: number;
	onBack: () => void;
}

export function BackIcon() {
	return (
		<svg
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M15 18l-6-6 6-6" />
		</svg>
	);
}

// Glava naloge: nazaj, naslov z napredkom in vrstica napredka
function TaskHeader({ title, done, total, onBack }: TaskHeaderProps) {
	const percent = total > 0 ? Math.round((done / total) * 100) : 0;
	return (
		<header className="task-header">
			<button
				type="button"
				className="task-header__back"
				aria-label="Nazaj na misijo"
				data-ui-sound
				onClick={onBack}
			>
				<BackIcon />
			</button>
			<div className="task-header__main">
				<h1 className="task-header__title">
					{title} · {done} od {total}
				</h1>
				<div
					className="task-header__progress"
					role="progressbar"
					aria-valuemin={0}
					aria-valuemax={total}
					aria-valuenow={done}
					aria-label="Napredek"
				>
					<div
						className="task-header__bar"
						style={{ width: `${percent}%` }}
					/>
				</div>
			</div>
		</header>
	);
}

export default TaskHeader;
