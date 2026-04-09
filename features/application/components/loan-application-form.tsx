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
import { loanApplicationSchema, type LoanApplicationValues } from "@/features/application/schema";
import { submitLoanApplication } from "@/features/application/service";
import { useToast } from "@/lib/hooks/use-toast";

export function LoanApplicationForm() {
  const { toast } = useToast();
  const { dictionary } = useI18n();
  const localePath = useLocalePath();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoanApplicationValues>({
    resolver: zodResolver(loanApplicationSchema),
    defaultValues: {
      nationalId: "",
      monthlyIncome: 0,
      employerName: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await submitLoanApplication(values);
    toast({
      title: dictionary.flow.application.toastTitle,
      description: dictionary.flow.application.toastDescription,
    });
  });

  return (
    <FlowPageCard
      eyebrow={dictionary.flow.application.eyebrow}
      title={dictionary.flow.application.title}
      description={dictionary.flow.application.description}
      className="pb-36 sm:pb-40"
    >
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <FormField label={dictionary.flow.application.nationalIdLabel} error={errors.nationalId}>
          <Input
            autoComplete="off"
            enterKeyHint="next"
            placeholder={dictionary.flow.application.nationalIdPlaceholder}
            {...register("nationalId")}
          />
        </FormField>
        <FormField label={dictionary.flow.application.monthlyIncomeLabel} error={errors.monthlyIncome}>
          <Input
            enterKeyHint="next"
            inputMode="numeric"
            placeholder={dictionary.flow.application.monthlyIncomePlaceholder}
            {...register("monthlyIncome", { valueAsNumber: true })}
          />
        </FormField>
        <FormField label={dictionary.flow.application.employerNameLabel} error={errors.employerName}>
          <Input
            autoComplete="organization"
            enterKeyHint="done"
            placeholder={dictionary.flow.application.employerNamePlaceholder}
            {...register("employerName")}
          />
        </FormField>
      </form>
      <FlowFormActions className="flex gap-3">
        <Button className="min-h-12 flex-1" disabled={isSubmitting} onClick={onSubmit} type="submit">
          {isSubmitting ? dictionary.flow.application.submitPending : dictionary.flow.application.submitIdle}
        </Button>
        <Button asChild className="min-h-12 flex-1" variant="outline">
          <Link href={localePath("/result")}>{dictionary.flow.application.viewResult}</Link>
        </Button>
      </FlowFormActions>
    </FlowPageCard>
  );
}
