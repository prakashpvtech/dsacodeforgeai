"use client";

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { LearningMemoryState, MemoryAction, LearningMemoryContextType, SpacedRepetitionItem, PRISTINE_USER_STATE } from "./types";

function sm2Algorithm(item: SpacedRepetitionItem, quality: number): SpacedRepetitionItem {
  let { interval, repetitions, easinessFactor } = item;

  if (quality >= 3) {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 6;
    } else {
      interval = Math.round(interval * easinessFactor);
    }
    repetitions++;
  } else {
    repetitions = 0;
    interval = 1;
  }

  easinessFactor = easinessFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easinessFactor < 1.3) easinessFactor = 1.3;

  const now = Date.now();
  const nextReview = now + interval * 24 * 60 * 60 * 1000;

  return {
    ...item,
    interval,
    repetitions,
    easinessFactor,
    lastReviewed: now,
    nextReview,
  };
}

function memoryReducer(state: LearningMemoryState, action: MemoryAction): LearningMemoryState {
  switch (action.type) {
    case "LOAD_STATE":
      return { ...state, ...action.payload };

    case "SOLVE_PROBLEM": {
      const { problemId, problemTitle, category, difficulty, timeTakenSeconds } = action.payload;
      const now = Date.now();

      // Update Topic Mastery
      const currentMastery = state.topicMastery[category] || {
        category,
        masteryPercentage: 0,
        problemsSolved: 0,
        lastPracticed: 0,
      };

      const masteryGain = difficulty === "Easy" ? 2 : difficulty === "Medium" ? 5 : 10;
      const newMastery = Math.min(100, currentMastery.masteryPercentage + masteryGain);

      // Add to revision queue if not already present
      const revisionItem = state.revisionQueue[problemId] || {
        problemId,
        problemTitle,
        category,
        lastReviewed: now,
        nextReview: now + 24 * 60 * 60 * 1000, // Review tomorrow
        interval: 1,
        easinessFactor: 2.5,
        repetitions: 1,
      };

      return {
        ...state,
        topicMastery: {
          ...state.topicMastery,
          [category]: {
            ...currentMastery,
            masteryPercentage: newMastery,
            problemsSolved: currentMastery.problemsSolved + 1,
            lastPracticed: now,
          },
        },
        revisionQueue: {
          ...state.revisionQueue,
          [problemId]: revisionItem,
        },
      };
    }

    case "REVIEW_PROBLEM": {
      const { problemId, quality } = action.payload;
      const item = state.revisionQueue[problemId];
      if (!item) return state;

      const updatedItem = sm2Algorithm(item, quality);
      return {
        ...state,
        revisionQueue: {
          ...state.revisionQueue,
          [problemId]: updatedItem,
        },
      };
    }

    case "UPDATE_PREFERENCES":
      return {
        ...state,
        preferences: {
          ...state.preferences,
          ...action.payload,
        },
      };

    default:
      return state;
  }
}

const LearningMemoryContext = createContext<LearningMemoryContextType | undefined>(undefined);

export function LearningMemoryProvider({ children, userId }: { children: React.ReactNode; userId?: string }) {
  const [state, dispatch] = useReducer(memoryReducer, PRISTINE_USER_STATE);

  const storageKey = userId ? `codeforge_memory_${userId}` : "codeforge_learning_memory";

  // Load from local storage on mount or when userId changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "LOAD_STATE", payload: parsed });
      } catch (e) {
        console.error("Failed to parse learning memory", e);
        dispatch({ type: "LOAD_STATE", payload: PRISTINE_USER_STATE });
      }
    } else {
      dispatch({ type: "LOAD_STATE", payload: PRISTINE_USER_STATE });
    }
  }, [storageKey]);

  // Save to local storage on state change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  const getDueRevisions = () => {
    const now = Date.now();
    return Object.values(state.revisionQueue).filter((item) => item.nextReview <= now);
  };

  const getAIContextPrompt = () => {
    const strongTopics = Object.values(state.topicMastery)
      .filter((t) => t.masteryPercentage >= 70)
      .map((t) => t.category);
    const weakTopics = Object.values(state.topicMastery)
      .filter((t) => t.masteryPercentage < 40 && t.problemsSolved > 0)
      .map((t) => t.category);
    
    let prompt = `You are an AI Mentor with the persona: ${state.preferences.aiPersonality}. `;
    prompt += `The user's preferred language is ${state.preferences.preferredLanguage}. `;
    
    if (strongTopics.length > 0) {
      prompt += `The user is strong in: ${strongTopics.join(", ")}. `;
    }
    if (weakTopics.length > 0) {
      prompt += `The user needs improvement in: ${weakTopics.join(", ")}. `;
    }
    
    prompt += `Adapt your tone and suggestions based on this profile.`;
    return prompt;
  };

  return (
    <LearningMemoryContext.Provider value={{ state, dispatch, getDueRevisions, getAIContextPrompt }}>
      {children}
    </LearningMemoryContext.Provider>
  );
}

export function useLearningMemory() {
  const context = useContext(LearningMemoryContext);
  if (context === undefined) {
    throw new Error("useLearningMemory must be used within a LearningMemoryProvider");
  }
  return context;
}
