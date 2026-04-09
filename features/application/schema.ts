import { z } from "zod";

export const loanApplicationSchema = z.object({
  nationalId: z.string().min(6, "Enter a valid ID number"),
  monthlyIncome: z.number().min(1, "Enter monthly income"),
  employerName: z.string().min(2, "Enter employer name"),
});

export type LoanApplicationValues = z.infer<typeof loanApplicationSchema>;
