import {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	type ReactNode,
} from "react";
import type { User as AuthUser } from "firebase/auth";
import { loadUser } from "../auth/auth";
import { db } from "../firebase";
import type { User } from "../models/user";
import {
	saveReviewSession,
	saveStepResult,
	type ReviewAnswer,
	type StepAttempt,
} from "../services/progress";
import { ProgressContext } from "../hooks/useProgress";

interface ProgressProviderProps {
	user: AuthUser;
	children: ReactNode;
}

export function ProgressProvider({ user, children }: ProgressProviderProps) {
	return (
		<AccountProgressProvider key={user.uid} user={user}>
			{children}
		</AccountProgressProvider>
	);
}

function AccountProgressProvider({
	user: authUser,
	children,
}: ProgressProviderProps) {
	const [state, setState] = useState<{
		user: User | null;
		loading: boolean;
		error: unknown;
	}>({ user: null, loading: true, error: null });
	const isMounted = useRef(true);
	const refreshVersion = useRef(0);

	const refresh = useCallback(async () => {
		if (!isMounted.current) return;
		const currentVersion = ++refreshVersion.current;
		setState((previous) => ({ ...previous, loading: true, error: null }));
		try {
			const loadedUser = await loadUser(authUser);
			if (
				isMounted.current &&
				currentVersion === refreshVersion.current
			) {
				setState({ user: loadedUser, loading: false, error: null });
			}
		} catch (error) {
			if (
				isMounted.current &&
				currentVersion === refreshVersion.current
			) {
				setState((previous) => ({
					...previous,
					loading: false,
					error,
				}));
			}
		}
	}, [authUser]);

	useEffect(() => {
		isMounted.current = true;
		void refresh();
		return () => {
			isMounted.current = false;
		};
	}, [refresh]);

	const saveStep = useCallback(
		async (
			missionId: string,
			stepId: string,
			attempt: StepAttempt,
			attemptId: string = crypto.randomUUID(),
		) => {
			if (!isMounted.current) {
				throw new Error("This account session has ended.");
			}
			const savedResult = await saveStepResult(
				db,
				authUser.uid,
				missionId,
				stepId,
				attempt,
				attemptId,
			);
			if (isMounted.current) await refresh();
			return savedResult;
		},
		[authUser.uid, refresh],
	);

	const saveReview = useCallback(
		async (
			answers: ReviewAnswer[],
			attemptId: string = crypto.randomUUID(),
		) => {
			if (!isMounted.current) {
				throw new Error("This account session has ended.");
			}
			const savedResult = await saveReviewSession(
				db,
				authUser.uid,
				answers,
				attemptId,
			);
			if (isMounted.current) await refresh();
			return savedResult;
		},
		[authUser.uid, refresh],
	);

	const value = useMemo(
		() => ({ ...state, refresh, saveStep, saveReview }),
		[state, refresh, saveStep, saveReview],
	);
	return <ProgressContext value={value}>{children}</ProgressContext>;
}
