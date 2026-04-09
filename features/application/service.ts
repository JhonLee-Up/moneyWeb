import type { LoanApplicationValues } from "@/features/application/schema";
import { captureHandledError } from "@/lib/sentry/capture";

export async function submitLoanApplication(payload: LoanApplicationValues) {
  try {
    return Promise.resolve({
      success: true,
      applicationId: "demo-application-id",
      payload,
    });
  } catch (error) {
    captureHandledError(error, {
      feature: "application",
      action: "submitLoanApplication",
    });
    throw error;
  }
}
