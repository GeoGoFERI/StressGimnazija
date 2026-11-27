import { FirebaseError } from "firebase/app";
import {
	collection,
	doc,
	getDocFromServer,
	getDocsFromServer,
	runTransaction,
	serverTimestamp,
	snapshotEqual,
	type DocumentData,
	type DocumentSnapshot,
	type Firestore,
} from "firebase/firestore";
import { missionsById, phrasesById } from "../data/missions";
import { CHAT_STEP_KEY, isMissionComplete } from "../game/mastery";
import { enterReview, scheduleAnswer } from "../game/review";
import { getMissionShells } from "../game/rewards";
import { updateStreak } from "../game/streak";
import type { MissionProgress, ReviewEntry, Streak } from "../models/progress";
import { getLocalDay } from "../utils/date";
import {
	parseMissionProgress,
	parseReviewEntry,
	parseStreak,
} from "./progressValidation";

// Kar pošlje naloga ob koncu koraka
export interface StepAttempt {
	accuracy: number; // 0–1
	items: number; // 1–200
	reviewPhraseIds: string[]; // fraze, ki gredo v ponavljanje
}

export interface SaveStepResult {
	accuracy: number;
	previousAccuracy: number | null;
	shellsGained: number;
	missionCompleted: boolean;
	newlyCompleted: boolean;
	reviewAdded: string[];
	streak: Streak;
}

export async function loadMissionProgress(
	db: Firestore,
	userId: string,
): Promise<Record<string, MissionProgress>> {
	const snapshot = await getDocsFromServer(
		collection(db, "users", userId, "missions"),
	);
	return Object.fromEntries(
		snapshot.docs.map((document) => [
			document.id,
			parseMissionProgress(document.data()),
		]),
	);
}

export async function loadReview(
	db: Firestore,
	userId: string,
): Promise<Record<string, ReviewEntry>> {
	const snapshot = await getDocsFromServer(
		collection(db, "users", userId, "review"),
	);
	return Object.fromEntries(
		snapshot.docs
			.filter((document) => phrasesById.has(document.id))
			.map((document) => [
				document.id,
				parseReviewEntry(document.data()),
			]),
	);
}

export async function loadStreak(
	db: Firestore,
	userId: string,
): Promise<Streak> {
	const snapshot = await getDocFromServer(doc(db, "users", userId));
	return parseStreak(snapshot.data()?.streak);
}

function validateAttempt(attempt: StepAttempt): StepAttempt {
	if (
		!Number.isFinite(attempt.accuracy) ||
		attempt.accuracy < 0 ||
		attempt.accuracy > 1 ||
		!Number.isInteger(attempt.items) ||
		attempt.items < 1 ||
		attempt.items > 200 ||
		attempt.reviewPhraseIds.some((id) => !phrasesById.has(id))
	) {
		throw new Error("Invalid step attempt.");
	}
	return {
		accuracy: attempt.accuracy,
		items: attempt.items,
		reviewPhraseIds: [...new Set(attempt.reviewPhraseIds)].sort(),
	};
}

// Ponovi transakcijo, če jo pravila zavrnejo zaradi sočasne spremembe
async function withRetry<T>(
	db: Firestore,
	receiptPath: string[],
	watchedPath: string[],
	run: (remember: (snapshot: DocumentSnapshot) => void) => Promise<T>,
): Promise<T> {
	const receiptReference = doc(db, receiptPath.join("/"));
	const watchedReference = doc(db, watchedPath.join("/"));
	for (let retry = 0; ; retry++) {
		let lastRead: DocumentSnapshot | undefined;
		try {
			return await run((snapshot) => {
				lastRead = snapshot;
			});
		} catch (error) {
			if (
				retry >= 4 ||
				!(error instanceof FirebaseError) ||
				error.code !== "permission-denied" ||
				!lastRead
			) {
				throw error;
			}
			if ((await getDocFromServer(receiptReference)).exists()) continue;
			const latest = await getDocFromServer(watchedReference);
			if (snapshotEqual(latest, lastRead)) throw error;
		}
	}
}

export async function saveStepResult(
	db: Firestore,
	userId: string,
	missionId: string,
	stepId: string,
	result: StepAttempt,
	attemptId: string,
	now = new Date(),
): Promise<SaveStepResult> {
	const mission = missionsById.get(missionId);
	if (!mission) throw new Error("Unknown mission.");
	if (
		stepId !== CHAT_STEP_KEY &&
		!mission.steps.some((step) => step.id === stepId)
	) {
		throw new Error("Unknown step.");
	}
	if (!attemptId || attemptId.includes("/")) {
		throw new Error("Invalid attempt ID.");
	}
	const attempt = validateAttempt(result);
	const today = getLocalDay(now);
	const missionPath = ["users", userId, "missions", missionId];
	const receiptPath = ["users", userId, "attempts", attemptId];
	const missionReference = doc(db, missionPath.join("/"));
	const userReference = doc(db, "users", userId);
	const receiptReference = doc(db, receiptPath.join("/"));
	const reviewReferences = attempt.reviewPhraseIds.map((phraseId) =>
		doc(db, "users", userId, "review", phraseId),
	);

	return withRetry(db, receiptPath, missionPath, (remember) =>
		runTransaction(db, async (transaction) => {
			const receipt = await transaction.get(receiptReference);
			if (receipt.exists()) {
				const saved = receipt.data();
				if (
					saved.missionId !== missionId ||
					saved.stepId !== stepId ||
					saved.result?.accuracy !== attempt.accuracy
				) {
					throw new Error("Attempt ID already used.");
				}
				return saved.result as SaveStepResult;
			}
			// Vsa branja morajo biti pred pisanji
			const userSnapshot = await transaction.get(userReference);
			const snapshot = await transaction.get(missionReference);
			const reviewSnapshots = await Promise.all(
				reviewReferences.map((reference) => transaction.get(reference)),
			);
			remember(snapshot);

			const stored = snapshot.data();
			const previous = snapshot.exists()
				? parseMissionProgress(stored)
				: { steps: {} };
			const previousAccuracy = previous.steps[stepId]?.accuracy ?? null;
			const improved =
				previousAccuracy === null ||
				attempt.accuracy > previousAccuracy;
			const nextProgress: MissionProgress = {
				steps: improved
					? {
							...previous.steps,
							[stepId]: {
								accuracy: attempt.accuracy,
								items: attempt.items,
								at: now.getTime(),
							},
						}
					: previous.steps,
			};
			const wasComplete = previous.completedAt !== undefined;
			const missionCompleted =
				wasComplete || isMissionComplete(mission, nextProgress);
			const newlyCompleted = missionCompleted && !wasComplete;

			// Shranjene vrednosti (časovne žige) prepišemo nespremenjene
			if (improved || newlyCompleted) {
				const data: DocumentData = {
					steps: {
						...(stored?.steps ?? {}),
						...(improved
							? {
									[stepId]: {
										accuracy: attempt.accuracy,
										items: attempt.items,
										at: serverTimestamp(),
									},
								}
							: {}),
					},
				};
				if (wasComplete) data.completedAt = stored?.completedAt;
				else if (newlyCompleted) data.completedAt = serverTimestamp();
				transaction.set(missionReference, data);
			}

			reviewSnapshots.forEach((reviewSnapshot, index) => {
				const existing = reviewSnapshot.exists()
					? parseReviewEntry(reviewSnapshot.data())
					: undefined;
				transaction.set(
					reviewReferences[index],
					enterReview(existing, today),
				);
			});

			const userData = userSnapshot.data() ?? {};
			const streak = updateStreak(parseStreak(userData.streak), today);
			const shellsGained = getMissionShells(
				attempt.accuracy,
				previousAccuracy ?? undefined,
				newlyCompleted,
			);
			transaction.set(
				userReference,
				{
					shells: ((userData.shells as number) ?? 0) + shellsGained,
					streak,
				},
				{ merge: true },
			);

			const savedResult: SaveStepResult = {
				accuracy: attempt.accuracy,
				previousAccuracy,
				shellsGained,
				missionCompleted,
				newlyCompleted,
				reviewAdded: attempt.reviewPhraseIds,
				streak,
			};
			transaction.set(receiptReference, {
				missionId,
				stepId,
				result: savedResult,
			});
			return savedResult;
		}),
	);
}

export interface ReviewAnswer {
	phraseId: string;
	correct: boolean;
}

export interface SaveReviewResult {
	correct: number;
	total: number;
	streak: Streak;
}

// Shrani celotno sejo ponavljanja v eni transakciji
export async function saveReviewSession(
	db: Firestore,
	userId: string,
	answers: ReviewAnswer[],
	attemptId: string,
	now = new Date(),
): Promise<SaveReviewResult> {
	if (
		answers.length === 0 ||
		answers.some((answer) => !phrasesById.has(answer.phraseId)) ||
		new Set(answers.map((answer) => answer.phraseId)).size !==
			answers.length
	) {
		throw new Error("Invalid review session.");
	}
	if (!attemptId || attemptId.includes("/")) {
		throw new Error("Invalid attempt ID.");
	}
	const today = getLocalDay(now);
	const userReference = doc(db, "users", userId);
	const receiptReference = doc(db, "users", userId, "attempts", attemptId);
	const references = answers.map((answer) =>
		doc(db, "users", userId, "review", answer.phraseId),
	);
	return runTransaction(db, async (transaction) => {
		const receipt = await transaction.get(receiptReference);
		if (receipt.exists()) return receipt.data().result as SaveReviewResult;
		const userSnapshot = await transaction.get(userReference);
		const snapshots = await Promise.all(
			references.map((reference) => transaction.get(reference)),
		);
		snapshots.forEach((snapshot, index) => {
			const existing = snapshot.exists()
				? parseReviewEntry(snapshot.data())
				: undefined;
			transaction.set(
				references[index],
				scheduleAnswer(existing, answers[index].correct, today),
			);
		});
		const streak = updateStreak(
			parseStreak(userSnapshot.data()?.streak),
			today,
		);
		transaction.set(userReference, { streak }, { merge: true });
		const result: SaveReviewResult = {
			correct: answers.filter((answer) => answer.correct).length,
			total: answers.length,
			streak,
		};
		transaction.set(receiptReference, {
			missionId: "",
			stepId: "review",
			result,
		});
		return result;
	});
}
