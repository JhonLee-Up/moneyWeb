import type { LoanSelectionValues } from "@/features/loan/schema";

export async function saveLoanSelection(payload: LoanSelectionValues) {
  return Promise.resolve({
    success: true,
    selection: payload,
  });
}
