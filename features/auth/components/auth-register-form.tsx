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
import { type RegisterFormValues, registerSchema } from "@/features/auth/schema";
import { useToast } from "@/lib/hooks/use-toast";
import { useAuthStore } from "@/stores/auth-store";

export function AuthRegisterForm() {
  const setPhone = useAuthStore((state) => state.setPhone);
  const { toast } = useToast();
  const { dictionary } = useI18n();
  const localePath = useLocalePath();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", phone: "", agreed: false },
  });

  const onSubmit = handleSubmit(async (values) => {
    await requestOtp(values);
    setPhone(values.phone);
    toast({
      title: dictionary.flow.register.toastTitle,
      description: dictionary.flow.register.toastDescription,
    });
  });

  return (
    <FlowPageCard
      eyebrow={dictionary.flow.register.eyebrow}
      title={dictionary.flow.register.title}
      description={dictionary.flow.register.description}
      className="pb-32 sm:pb-36"
    >
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <FormField label={dictionary.flow.register.fullNameLabel} error={errors.fullName}>
          <Input
            autoComplete="name"
            enterKeyHint="next"
            placeholder={dictionary.flow.register.fullNamePlaceholder}
            {...register("fullName")}
          />
        </FormField>
        <FormField label={dictionary.flow.register.phoneLabel} error={errors.phone}>
          <Input
            autoComplete="tel"
            enterKeyHint="send"
            inputMode="tel"
            placeholder={dictionary.flow.register.phonePlaceholder}
            {...register("phone")}
          />
        </FormField>
        <label className="flex items-start gap-3 rounded-lg border p-4 text-sm">
          <input className="mt-1" type="checkbox" {...register("agreed")} />
          <span>{dictionary.flow.register.agreement}</span>
        </label>
        {errors.agreed ? <p className="text-sm text-destructive">{errors.agreed.message}</p> : null}
      </form>
      <FlowFormActions>
        <Button className="min-h-12 w-full" disabled={isSubmitting} onClick={onSubmit} type="submit">
          {isSubmitting ? dictionary.flow.register.submitPending : dictionary.flow.register.submitIdle}
        </Button>
      </FlowFormActions>
      <p className="mt-4 text-sm text-muted-foreground">
        {dictionary.flow.register.secondaryText}{" "}
        <Link className="font-medium text-primary" href={localePath("/login")}>
          {dictionary.flow.register.secondaryLink}
        </Link>
      </p>
    </FlowPageCard>
  );
}
