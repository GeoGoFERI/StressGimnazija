import { useEffect, useState } from "react";
import type { User as AuthUser } from "firebase/auth";
import {
	Navigate,
	Outlet,
	Route,
	Routes,
	useNavigate,
	useParams,
} from "react-router";
import { getAuthErrorMessage, logIn, logOut, register } from "./auth/auth";
import { useAuth } from "./hooks/useAuth";
import { useScrollToTop } from "./hooks/useScrollToTop";
import { useUiAudio } from "./hooks/useUiAudio";
import MissionAccess from "./components/mission/MissionAccess";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import AuthPage, { type AuthFormValues } from "./pages/auth/AuthPage";
import "./pages/auth/AuthPage.css";
import ChatPage from "./pages/chat/ChatPage";
import MaturaMockPage from "./pages/matura/MaturaMockPage";
import MissionPage from "./pages/mission/MissionPage";
import StepRoute from "./pages/mission/StepRoute";
import MissionMap from "./pages/missions/MissionMap";
import ProgressPage from "./pages/progress/ProgressPage";
import ReviewPage from "./pages/review/ReviewPage";
import StreakCard from "./components/streak/StreakCard";
import WeeklyPhraseCard from "./components/weekly-phrase/WeeklyPhraseCard";
import EditProfile from "./pages/profile/EditProfile";
import Profile from "./pages/profile/Profile";
import Rewards from "./pages/rewards/Rewards";
import { chatScenarios } from "./data/chat-scenarios";
import { missionsById } from "./data/missions";
import { DEFAULT_THEME, getShopItem } from "./data/shop";
import { ProgressProvider } from "./progress/ProgressProvider";
import { useProgress } from "./hooks/useProgress";

function App() {
	useUiAudio();
	useScrollToTop();
	const { user, loading, error } = useAuth();
	const [submitting, setSubmitting] = useState(false);
	const navigate = useNavigate();

	async function handleAuthenticate(values: AuthFormValues) {
		setSubmitting(true);
		try {
			if (values.mode === "register") {
				const { firstName, lastName, displayName, avatar } = values;
				await register(
					{ firstName, lastName, displayName, avatar },
					values.email,
					values.password,
				);
			} else {
				await logIn(values.email, values.password);
			}
			navigate("/", { replace: true });
		} finally {
			setSubmitting(false);
		}
	}

	if (loading || error || !user || submitting) {
		return (
			<main className="auth-layout">
				{loading ? (
					<p role="status">Nalaganje…</p>
				) : error ? (
					<p className="auth-error" role="alert">
						{error}
					</p>
				) : (
					<AuthPage
						submitting={submitting}
						onSubmit={handleAuthenticate}
					/>
				)}
			</main>
		);
	}

	return (
		<ProgressProvider user={user}>
			<AuthenticatedRoutes authUser={user} />
		</ProgressProvider>
	);
}

function AuthenticatedRoutes({ authUser }: { authUser: AuthUser }) {
	const navigate = useNavigate();
	const { user } = useProgress();
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route
					path="/"
					element={
						<MissionMap
							progress={user?.missionProgress ?? {}}
							displayName={user?.displayName}
							aside={
								<>
									{user && (
										<StreakCard streak={user.streak} />
									)}
									<WeeklyPhraseCard />
								</>
							}
						/>
					}
				/>
				<Route
					path="/ponavljanje"
					element={user && <ReviewPage key={user.id} user={user} />}
				/>
				<Route
					path="/napredek"
					element={user && <ProgressPage user={user} />}
				/>
				<Route
					path="/matura"
					element={
						user && <MaturaMockPage key={user.id} user={user} />
					}
				/>
				<Route
					path="/klepet/:scenarioId"
					element={<ChatPage key={user?.id} />}
				/>
				<Route path="/nagrade" element={<Rewards />} />
				<Route
					path="/profil"
					element={
						user && (
							<Profile
								key={user.id}
								user={user}
								onEdit={() => navigate("/profil/uredi")}
							/>
						)
					}
				/>
				<Route
					path="/profil/uredi"
					element={<EditProfile key={authUser.uid} user={authUser} />}
				/>
				<Route path="/misija/:missionId" element={<MissionAccess />}>
					<Route index element={<MissionRoute />} />
				</Route>
				<Route
					path="/misija/:missionId/korak/:stepId"
					element={<MissionAccess />}
				>
					<Route index element={<StepRoute />} />
				</Route>
			</Route>
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}

// Strani z navigacijo na vrhu
function AppLayout() {
	const { user, loading, error, refresh } = useProgress();
	const [logoutError, setLogoutError] = useState("");
	const activeTheme = user?.activeTheme;

	// Izbrana tema velja za celo aplikacijo, barve so v styles/themes.css
	useEffect(() => {
		const root = document.documentElement;
		// Neznan id ali id okvirja obravnavamo kot privzeto temo
		const isTheme = getShopItem(activeTheme ?? "")?.type === "theme";
		if (!activeTheme || activeTheme === DEFAULT_THEME || !isTheme) {
			root.removeAttribute("data-theme");
		} else {
			root.dataset.theme = activeTheme;
		}
		// Ob odjavi se vrne privzeta tema
		return () => root.removeAttribute("data-theme");
	}, [activeTheme]);

	async function handleLogOut() {
		try {
			await logOut();
		} catch (error) {
			setLogoutError(getAuthErrorMessage(error));
		}
	}

	return (
		<div className="app-layout">
			<Navbar />

			<div className="app-layout__content">
				{!user ? (
					<main className="auth-layout">
						<section className="auth-card">
							{loading ? (
								<p role="status">Nalaganje napredka…</p>
							) : (
								<>
									<p className="auth-error" role="alert">
										Podatkov ni bilo mogoče naložiti.
									</p>
									<button
										data-ui-sound
										onClick={() => void refresh()}
									>
										Poskusi znova
									</button>
								</>
							)}
							{logoutError && <p role="alert">{logoutError}</p>}
							<button data-ui-sound onClick={handleLogOut}>
								Odjavi se
							</button>
						</section>
					</main>
				) : (
					<>
						{error && (
							<section>
								<p className="auth-error" role="alert">
									Napredka ni bilo mogoče osvežiti. Prikazani
									so zadnji naloženi podatki.
								</p>
								<button
									data-ui-sound
									onClick={() => void refresh()}
								>
									Poskusi znova
								</button>
							</section>
						)}
						{loading && <p role="status">Osveževanje napredka…</p>}
						<Outlet />
					</>
				)}
			</div>

			<Footer />
		</div>
	);
}

// Misijo poiščemo po id-ju iz naslova, neznan id vrne na zemljevid
function MissionRoute() {
	const { missionId = "" } = useParams();
	const { user } = useProgress();
	const mission = missionsById.get(missionId);
	if (!mission) return <Navigate to="/" replace />;
	const scenario = chatScenarios.find(
		(candidate) => candidate.missionId === mission.id,
	);
	return (
		<MissionPage
			key={missionId}
			mission={mission}
			progress={user?.missionProgress[mission.id]}
			bonus={
				scenario && {
					scenarioId: scenario.id,
					label: scenario.titleSl,
				}
			}
		/>
	);
}

export default App;
