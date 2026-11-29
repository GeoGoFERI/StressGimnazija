import { Navigate, Outlet, useParams } from "react-router";
import { UNLOCK_ALL } from "../../config";
import { missions, missionsById } from "../../data/missions";
import { getMissionStatus, getStepStatuses } from "../../game/mastery";
import { useProgress } from "../../hooks/useProgress";

// Zaklenjena misija ali korak vrne uporabnika na zemljevid oz. misijo
export default function MissionAccess() {
	const { missionId = "", stepId } = useParams();
	const { user } = useProgress();
	if (!user) return null;
	const mission = missionsById.get(missionId);
	if (
		!mission ||
		getMissionStatus(
			missions,
			user.missionProgress,
			missionId,
			UNLOCK_ALL,
		) === "locked"
	) {
		return <Navigate to="/" replace />;
	}
	if (stepId) {
		const entry = getStepStatuses(
			mission,
			user.missionProgress[missionId],
			UNLOCK_ALL,
		).find((candidate) => candidate.step.id === stepId);
		if (!entry || entry.status === "locked") {
			return <Navigate to={`/misija/${missionId}`} replace />;
		}
	}
	return <Outlet key={`${user.id}:${missionId}`} />;
}
