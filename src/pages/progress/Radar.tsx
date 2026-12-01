import { useEffect, useRef, useState } from "react";
import type { StrandLevel } from "../../game/mastery";
import { bandRank, STRAND_LABELS, type Strand } from "../../models/strand";

interface RadarProps {
	levels: StrandLevel[];
	weakest: Strand | null;
}

// Vrednost na osi: obroči so B1, B2 in C1, napredek do naslednje ravni vmes
function radarValue(level: StrandLevel): number {
	if (!level.level) return 0.04;
	const rank = bandRank(level.level);
	const progress = level.level === "C1" ? 0 : level.progressToNext;
	return Math.min(1, (rank + 1 + progress) / 3);
}

const LABEL_FONT = 14;

// Radar petih področij, izrisan v dejanski velikosti (ResizeObserver)
function Radar({ levels, weakest }: RadarProps) {
	const boxRef = useRef<HTMLDivElement>(null);
	const [width, setWidth] = useState(340);

	useEffect(() => {
		const box = boxRef.current;
		if (!box) return;
		const observer = new ResizeObserver(([entry]) => {
			setWidth(Math.max(260, Math.round(entry.contentRect.width)));
		});
		observer.observe(box);
		return () => observer.disconnect();
	}, []);

	// Prostor za oznake okoli mnogokotnika
	const height = Math.round(Math.min(width * 0.82, 360));
	const radius = Math.min(width / 2 - 70, height / 2 - 40);
	const cx = width / 2;
	const cy = height / 2 + 8;
	const angle = (index: number) =>
		-Math.PI / 2 + (index * 2 * Math.PI) / levels.length;
	const point = (index: number, value: number) => [
		cx + Math.cos(angle(index)) * radius * value,
		cy + Math.sin(angle(index)) * radius * value,
	];
	const ring = (value: number) =>
		levels.map((_, index) => point(index, value).join(",")).join(" ");
	const shape = levels
		.map((level, index) => point(index, radarValue(level)).join(","))
		.join(" ");

	const description = levels
		.map(
			(level) =>
				`${STRAND_LABELS[level.strand]} ${level.level ?? "še ni podatkov"}`,
		)
		.join(", ");

	return (
		<div ref={boxRef} className="radar">
			<svg
				width={width}
				height={height}
				viewBox={`0 0 ${width} ${height}`}
				role="img"
				aria-label={`Radar: ${description}`}
			>
				<g fill="none" stroke="var(--line)" strokeWidth="1">
					{[1 / 3, 2 / 3, 1].map((value) => (
						<polygon key={value} points={ring(value)} />
					))}
					{levels.map((level, index) => {
						const [x, y] = point(index, 1);
						return (
							<line
								key={level.strand}
								x1={cx}
								y1={cy}
								x2={x}
								y2={y}
							/>
						);
					})}
				</g>
				<polygon
					points={shape}
					fill="var(--sea)"
					fillOpacity="0.18"
					stroke="var(--sea)"
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				{levels.map((level, index) => {
					const [x, y] = point(index, radarValue(level));
					const isWeakest = level.strand === weakest;
					return (
						<circle
							key={level.strand}
							cx={x}
							cy={y}
							r={isWeakest ? 5.5 : 3.5}
							fill={isWeakest ? "var(--berry)" : "var(--sea)"}
						/>
					);
				})}
				{levels.map((level, index) => {
					const [x, y] = point(index, 1.12);
					const cos = Math.cos(angle(index));
					const anchor =
						Math.abs(cos) < 0.2
							? "middle"
							: cos > 0
								? "start"
								: "end";
					const isWeakest = level.strand === weakest;
					const top = Math.sin(angle(index)) < -0.9;
					return (
						<text
							key={level.strand}
							x={x}
							y={top ? y - 20 : y + 4}
							textAnchor={anchor}
							fontSize={LABEL_FONT}
							className="radar__label"
						>
							<tspan
								x={x}
								fontWeight="700"
								fill={isWeakest ? "var(--berry)" : "var(--ink)"}
							>
								{STRAND_LABELS[level.strand]}
							</tspan>
							<tspan
								x={x}
								dy={LABEL_FONT + 3}
								fill={
									isWeakest ? "var(--berry)" : "var(--muted)"
								}
							>
								{level.level ?? "–"}
							</tspan>
						</text>
					);
				})}
			</svg>
		</div>
	);
}

export default Radar;
