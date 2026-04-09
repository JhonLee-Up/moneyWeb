import { z } from "zod";

export const loanSelectionSchema = z.object({
  amount: z.number().min(1000, "Minimum amount is 1000").max(50000, "Maximum amount is 50000"),
  periodDays: z.number().min(7, "Minimum period is 7 days").max(90, "Maximum period is 90 days"),
});

export type LoanSelectionValues = z.infer<typeof loanSelectionSchema>;
