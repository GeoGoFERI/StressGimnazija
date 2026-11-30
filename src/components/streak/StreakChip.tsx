import { Link } from "react-router";
import { getVisibleStreak } from "../../game/streak";
import type { Streak } from "../../models/progress";
import { getLocalDay } from "../../utils/date";
import { plural } from "../../utils/plural";
import Tobi from "../mascot/Tobi";
import "./StreakChip.css";

// Niz dni zapored z majhnim Tobijem, povezava na ponavljanje
export default function StreakChip({ streak }: { streak: Streak }) {
	const count = getVisibleStreak(streak, getLocalDay());
	const label = plural(count, ["dan", "dneva", "dnevi", "dni"]);
	return (
		<Link
			to="/ponavljanje"
			className={
				count > 0 ? "streak-chip" : "streak-chip streak-chip--empty"
			}
			data-ui-sound
			aria-label={`Niz: ${label} zapored. Odpri ponavljanje.`}
			title="Dni zapored"
		>
			<Tobi mood={count > 0 ? "cheer" : "happy"} size={24} />
			<span>{count}</span>
		</Link>
	);
}
