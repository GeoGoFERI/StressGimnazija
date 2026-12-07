import "./RewardIcon.css";

const ICONS = {
	shell: { src: "/openmoji/seashell.svg", alt: "školjke" },
	mission: { src: "/openmoji/1F3C1.svg", alt: "misije" },
};

export function RewardIcon({ kind }: { kind: keyof typeof ICONS }) {
	return <img className="reward-icon" {...ICONS[kind]} />;
}
