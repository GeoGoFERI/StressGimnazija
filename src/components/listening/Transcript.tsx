import type { Recording } from "../../models/listening";
import "./ListeningPlayer.css";

// Prepis posnetka po replikah
function Transcript({ recording }: { recording: Recording }) {
	return (
		<ol className="transcript" lang="en">
			{recording.lines.map((line, index) => (
				<li key={index}>
					<b>{recording.speakers[line.speaker]?.displayName}:</b>{" "}
					{line.text}
				</li>
			))}
		</ol>
	);
}

export default Transcript;
