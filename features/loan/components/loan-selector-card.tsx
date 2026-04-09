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
import { loanSelectionSchema, type LoanSelectionValues } from "@/features/loan/schema";
import { saveLoanSelection } from "@/features/loan/service";
import { useToast } from "@/lib/hooks/use-toast";
import { useLoanFlowStore } from "@/stores/loan-flow-store";

export function LoanSelectorCard() {
  const selection = useLoanFlowStore((state) => state.selection);
  const setSelection = useLoanFlowStore((state) => state.setSelection);
  const { toast } = useToast();
  const { dictionary } = useI18n();
  const localePath = useLocalePath();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoanSelectionValues>({
    resolver: zodResolver(loanSelectionSchema),
    defaultValues: selection,
  });

  const onSubmit = handleSubmit(async (values) => {
    await saveLoanSelection(values);
    setSelection(values);
    toast({
      title: dictionary.flow.loan.toastTitle,
      description: dictionary.flow.loan.toastDescription,
    });
  });

  return (
    <FlowPageCard
      eyebrow={dictionary.flow.loan.eyebrow}
      title={dictionary.flow.loan.title}
      description={dictionary.flow.loan.description}
      className="pb-32 sm:pb-36"
    >
      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <FormField label={dictionary.flow.loan.amountLabel} error={errors.amount}>
          <Input
            enterKeyHint="next"
            inputMode="numeric"
            placeholder={dictionary.flow.loan.amountPlaceholder}
            {...register("amount", { valueAsNumber: true })}
          />
        </FormField>
        <FormField label={dictionary.flow.loan.periodLabel} error={errors.periodDays}>
          <Input
            enterKeyHint="done"
            inputMode="numeric"
            placeholder={dictionary.flow.loan.periodPlaceholder}
            {...register("periodDays", { valueAsNumber: true })}
          />
        </FormField>
      </form>
      <FlowFormActions className="flex gap-3">
        <Button className="min-h-12 flex-1" disabled={isSubmitting} onClick={onSubmit} type="submit">
          {isSubmitting ? dictionary.flow.loan.savePending : dictionary.flow.loan.saveIdle}
        </Button>
        <Button asChild className="min-h-12 flex-1" variant="outline">
          <Link href={localePath("/application")}>{dictionary.flow.loan.nextStep}</Link>
        </Button>
      </FlowFormActions>
    </FlowPageCard>
  );
}
