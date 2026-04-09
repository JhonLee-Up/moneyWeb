"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/form-field";
import { FlowFormActions } from "@/components/flow/flow-form-actions";
import { FlowPageCard } from "@/components/flow/flow-page-card";
import { useI18n, useLocalePath } from "@/components/providers/i18n-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { requestOtp } from "@/features/auth/service";
import { type LoginFormValues, loginSchema } from "@/features/auth/schema";
import { useToast } from "@/lib/hooks/use-toast";
import { useAuthStore } from "@/stores/auth-store";

export function AuthLoginForm() {
  const setPhone = useAuthStore((state) => state.setPhone);
  const { toast } = useToast();
  const { dictionary } = useI18n();
  const localePath = useLocalePath();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { phone: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    await requestOtp(values);
    setPhone(values.phone);
    toast({
      title: dictionary.flow.login.toastTitle,
      description: dictionary.flow.login.toastDescription,
    });
  });

  return (
    <FlowPageCard
      eyebrow={dictionary.flow.login.eyebrow}
      title={dictionary.flow.login.title}
      description={dictionary.flow.login.description}
      className="pb-28 sm:pb-32"
    >
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <FormField label={dictionary.flow.login.phoneLabel} error={errors.phone}>
          <Input
            autoComplete="tel"
            enterKeyHint="send"
            inputMode="tel"
            placeholder={dictionary.flow.login.phonePlaceholder}
            {...register("phone")}
          />
        </FormField>
      </form>
      <FlowFormActions>
        <Button className="min-h-12 w-full" disabled={isSubmitting} type="submit" form={undefined} onClick={onSubmit}>
          {isSubmitting ? dictionary.flow.login.submitPending : dictionary.flow.login.submitIdle}
        </Button>
      </FlowFormActions>
      <p className="mt-4 text-sm text-muted-foreground">
        {dictionary.flow.login.secondaryText}{" "}
        <Link className="font-medium text-primary" href={localePath("/register")}>
          {dictionary.flow.login.secondaryLink}
        </Link>
      </p>
    </FlowPageCard>
  );
}
