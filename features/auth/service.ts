import type { LoginFormValues, OtpFormValues, RegisterFormValues } from "@/features/auth/schema";

export async function requestOtp(payload: LoginFormValues | RegisterFormValues) {
  return Promise.resolve({
    success: true,
    phone: payload.phone,
  });
}

export async function verifyOtp(payload: OtpFormValues) {
  return Promise.resolve({
    success: payload.otp === "123456",
  });
}
