"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/form-field";
import { FlowFormActions } from "@/components/flow/flow-form-actions";
import { FlowPageCard } from "@/components/flow/flow-page-card";
import { useI18n } from "@/components/providers/i18n-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { otpSchema, type OtpFormValues } from "@/features/auth/schema";
import { verifyOtp } from "@/features/auth/service";
import { useToast } from "@/lib/hooks/use-toast";

export function OtpForm() {
  const { toast } = useToast();
  const { dictionary } = useI18n();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await verifyOtp(values);
    toast({
      title: result.success ? dictionary.flow.otp.successTitle : dictionary.flow.otp.errorTitle,
      description: result.success
        ? dictionary.flow.otp.successDescription
        : dictionary.flow.otp.errorDescription,
    });
  });

  return (
    <FlowPageCard
      eyebrow={dictionary.flow.otp.eyebrow}
      title={dictionary.flow.otp.title}
      description={dictionary.flow.otp.description}
      className="pb-28 sm:pb-32"
    >
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <FormField label={dictionary.flow.otp.codeLabel} error={errors.otp} hint={dictionary.flow.otp.hint}>
          <Input
            autoComplete="one-time-code"
            enterKeyHint="done"
            inputMode="numeric"
            maxLength={6}
            placeholder={dictionary.flow.otp.codePlaceholder}
            {...register("otp")}
          />
        </FormField>
      </form>
      <FlowFormActions>
        <Button className="min-h-12 w-full" disabled={isSubmitting} onClick={onSubmit} type="submit">
          {isSubmitting ? dictionary.flow.otp.submitPending : dictionary.flow.otp.submitIdle}
        </Button>
      </FlowFormActions>
    </FlowPageCard>
  );
}
