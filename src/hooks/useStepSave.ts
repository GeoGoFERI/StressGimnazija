import { useCallback, useEffect, useRef, useState } from "react";
import type { SaveStepResult, StepAttempt } from "../services/progress";

interface StepSaveState {
	status: "idle" | "saving" | "saved" | "error";
	savedResult: SaveStepResult | null;
	error: unknown;
}

// Shrani rezultat koraka natanko enkrat; ponovni poskus uporabi isti attemptId,
// zato se školjke ne podvojijo.
export function useStepSave(
	initialAttempt: StepAttempt,
	initialSave: (
		attempt: StepAttempt,
		attemptId: string,
	) => Promise<SaveStepResult>,
) {
	const [attempt] = useState<StepAttempt>(() => ({ ...initialAttempt }));
	const [saveAttempt] = useState(() => initialSave);
	const [attemptId] = useState(() => crypto.randomUUID());
	const [state, setState] = useState<StepSaveState>({
		status: "idle",
		savedResult: null,
		error: null,
	});
	const isMounted = useRef(true);
	const isSaved = useRef(false);
	const pendingSave = useRef<Promise<void> | null>(null);

	useEffect(() => {
		isMounted.current = true;
		return () => {
			isMounted.current = false;
		};
	}, []);

	const save = useCallback((): Promise<void> => {
		if (!isMounted.current || isSaved.current) return Promise.resolve();
		if (pendingSave.current) return pendingSave.current;

		pendingSave.current = Promise.resolve()
			.then(() => saveAttempt(attempt, attemptId))
			.then(
				(savedResult) => {
					isSaved.current = true;
					if (isMounted.current) {
						setState({ status: "saved", savedResult, error: null });
					}
				},
				(error: unknown) => {
					if (isMounted.current) {
						setState({ status: "error", savedResult: null, error });
					}
				},
			)
			.finally(() => {
				pendingSave.current = null;
			});
		setState({ status: "saving", savedResult: null, error: null });
		return pendingSave.current;
	}, [attempt, attemptId, saveAttempt]);

	return { ...state, attempt, save, retry: save };
}
