// Besedilo z odstavki (ločeni s prazno vrstico) in frazami med ** **
function HighlightedText({ text }: { text: string }) {
	return (
		<>
			{text.split("\n\n").map((paragraph, index) => (
				<p key={index}>
					{paragraph
						.split(/\*\*([^*]+)\*\*/g)
						.map((part, partIndex) =>
							partIndex % 2 === 1 ? (
								<mark key={partIndex}>{part}</mark>
							) : (
								part
							),
						)}
				</p>
			))}
		</>
	);
}

export default HighlightedText;
