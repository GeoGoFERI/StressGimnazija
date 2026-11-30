import { Link } from "react-router";
import { getVisibleStreak } from "../../game/streak";
import type { Streak } from "../../models/progress";
import { getLocalDay } from "../../utils/date";
import { plural } from "../../utils/plural";
import Tobi from "../mascot/Tobi";
import "./StreakChip.css";

// Kartica z nizom na zemljevidu misij
export default function StreakCard({ streak }: { streak: Streak }) {
	const today = getLocalDay();
	const count = getVisibleStreak(streak, today);
	return (
		<section className="streak-tile">
			<Tobi mood={count > 0 ? "cheer" : "happy"} size={40} />
			<div>
				<p className="streak-tile__count">
					{plural(count, ["dan", "dneva", "dnevi", "dni"])} zapored
				</p>
				<Link to="/ponavljanje" data-ui-sound>
					{streak.lastDay === today
						? "Ponovi fraze"
						: "Podaljšaj niz"}
				</Link>
			</div>
		</section>
	);
}
