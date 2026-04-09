import { create } from "zustand";
import type { LoanSelectionValues } from "@/features/loan/schema";

type LoanFlowStoreState = {
  selection: LoanSelectionValues;
  setSelection: (selection: LoanSelectionValues) => void;
};

export const useLoanFlowStore = create<LoanFlowStoreState>((set) => ({
  selection: {
    amount: 10000,
    periodDays: 30,
  },
  setSelection: (selection) => set({ selection }),
}));
