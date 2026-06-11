import { PRISTINE_USER_STATE } from "../types";

describe("New User Initialization Engine", () => {
  test("PRISTINE_USER_STATE must have exactly zero progress for all metrics", () => {
    // Core stats
    expect(PRISTINE_USER_STATE.xp).toBe(0);
    expect(PRISTINE_USER_STATE.level).toBe(1);
    expect(PRISTINE_USER_STATE.coins).toBe(0);
    
    // Engagement
    expect(PRISTINE_USER_STATE.currentStreak).toBe(0);
    expect(PRISTINE_USER_STATE.longestStreak).toBe(0);
    expect(PRISTINE_USER_STATE.skillTreeProgress).toBe(0);
    
    // Problem stats
    expect(PRISTINE_USER_STATE.problemsSolved).toBe(0);
    expect(PRISTINE_USER_STATE.solvedEasy).toBe(0);
    expect(PRISTINE_USER_STATE.solvedMedium).toBe(0);
    expect(PRISTINE_USER_STATE.solvedHard).toBe(0);
    
    // History & Analytics
    expect(PRISTINE_USER_STATE.recentActivity).toEqual([]);
    expect(PRISTINE_USER_STATE.achievements).toEqual([]);
    expect(PRISTINE_USER_STATE.aiMentorHistory).toEqual([]);
    expect(PRISTINE_USER_STATE.weakTopics).toEqual([]);
  });

  test("Memory object does not contain legacy keys or seed data", () => {
    const keys = Object.keys(PRISTINE_USER_STATE);
    expect(keys).not.toContain("mockData");
    expect(PRISTINE_USER_STATE.topicMastery).toEqual({});
  });
});
