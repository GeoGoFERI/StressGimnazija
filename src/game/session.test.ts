import { describe, expect, it } from "vitest";
import {
	createGameSession,
	gameSessionReducer,
	getAccuracy,
	getSessionSummary,
} from "./session";

describe("game session", () => {
	it("šteje pravilne odgovore v prvem poskusu", () => {
		let state = createGameSession({
			taskType: "reading",
			itemIds: ["a", "b", "c"],
		});
		state = gameSessionReducer(state, {
			type: "answer",
			itemId: "a",
			correct: true,
		});
		state = gameSessionReducer(state, {
			type: "answer",
			itemId: "b",
			correct: false,
		});
		expect(getSessionSummary(state).result).toBeNull();
		state = gameSessionReducer(state, {
			type: "answer",
			itemId: "b",
			correct: true,
		});
		state = gameSessionReducer(state, {
			type: "answer",
			itemId: "c",
			correct: true,
		});
		const summary = getSessionSummary(state);
		expect(summary.isComplete).toBe(true);
		expect(summary.erroredItemIds).toEqual(["b"]);
		expect(summary.result).toEqual({
			taskType: "reading",
			totalItems: 3,
			firstTryCorrect: 2,
			rawIncorrectSubmissions: 1,
			firstAttemptErrorItems: 1,
		});
		expect(getAccuracy(summary.result!)).toBeCloseTo(2 / 3);
	});

	it("ignorira odgovore na rešene ali neznane postavke", () => {
		let state = createGameSession({ taskType: "x", itemIds: ["a"] });
		state = gameSessionReducer(state, {
			type: "answer",
			itemId: "a",
			correct: true,
		});
		expect(
			gameSessionReducer(state, {
				type: "answer",
				itemId: "a",
				correct: false,
			}),
		).toBe(state);
		expect(() =>
			createGameSession({ taskType: "x", itemIds: [] }),
		).toThrow();
	});
});
