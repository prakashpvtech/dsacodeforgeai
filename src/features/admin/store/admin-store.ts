import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Problem } from '@/types/problem';
import { PROBLEMS } from '@/lib/problems-data';
import { generateFullSolution } from '@/lib/solution-generator';

interface AdminState {
  problems: Problem[];
  
  // Actions
  addProblem: (problem: Problem) => void;
  updateProblem: (id: string, updates: Partial<Problem>) => void;
  deleteProblem: (id: string) => void;
  archiveProblem: (id: string) => void;
  publishProblem: (id: string) => void;
  verifySolution: (id: string) => void;
  bulkUpdateDifficulty: (ids: string[], newDifficulty: "Easy" | "Medium" | "Hard") => void;
  autoGenerateMissingSolutions: () => void;
  resetToDefaults: () => void;
}

// Enhance initial static PROBLEMS with admin fields and fully generated solutions
const getInitialProblems = (): Problem[] => {
  return PROBLEMS.map(p => {
    // Generate the complete procedural solution for this problem
    const adminSolutions = generateFullSolution(p);
    
    return {
      ...p,
      isPublished: true, // all static problems are published
      isArchived: false,
      solutionVerificationStatus: 'Verified',
      adminSolutions
    };
  });
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      problems: getInitialProblems(),

      addProblem: (problem) => set((state) => ({
        problems: [{ ...problem, isPublished: false, isArchived: false, solutionVerificationStatus: 'Missing' }, ...state.problems]
      })),

      updateProblem: (id, updates) => set((state) => ({
        problems: state.problems.map(p => p.id === id ? { ...p, ...updates } : p)
      })),

      deleteProblem: (id) => set((state) => ({
        problems: state.problems.filter(p => p.id !== id)
      })),

      archiveProblem: (id) => set((state) => ({
        problems: state.problems.map(p => p.id === id ? { ...p, isArchived: true, isPublished: false } : p)
      })),

      publishProblem: (id) => set((state) => ({
        problems: state.problems.map(p => p.id === id ? { ...p, isPublished: true, isArchived: false } : p)
      })),

      verifySolution: (id) => set((state) => ({
        problems: state.problems.map(p => p.id === id ? { ...p, solutionVerificationStatus: 'Verified' } : p)
      })),

      bulkUpdateDifficulty: (ids, newDifficulty) => set((state) => ({
        problems: state.problems.map(p => ids.includes(p.id) ? { ...p, difficulty: newDifficulty } : p)
      })),

      autoGenerateMissingSolutions: () => set((state) => ({
        problems: state.problems.map(p => {
          if (p.solutionVerificationStatus !== 'Verified') {
            const adminSolutions = generateFullSolution(p);
            return { 
              ...p, 
              solutionVerificationStatus: 'Verified',
              adminSolutions 
            };
          }
          return p;
        })
      })),

      resetToDefaults: () => set({ problems: getInitialProblems() })
    }),
    {
      name: 'codeforge-admin-storage',
      version: 3,
      migrate: (persistedState: any, version: number) => {
        if (version === 0 || version === 1 || version === 2) {
          // If migrating from older version, reset to initial problems
          return { problems: getInitialProblems() };
        }
        return persistedState;
      }
    }
  )
);
