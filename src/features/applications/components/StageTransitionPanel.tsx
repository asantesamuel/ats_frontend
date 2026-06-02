import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { queryKeys } from "../../../shared/api/queryKeys";
import { Button } from "../../../shared/components/Button";
import {
  Field,
  Select,
  Textarea,
} from "../../../shared/components/FormControls";
import { ProblemErrorAlert } from "../../../shared/components/PageState";
import { useSelectedTeamMember } from "../../team-members/state/useSelectedTeamMember";
import { applicationsApi } from "../api/applicationsApi";
import { getAllowedNextStages } from "../domain/stageTransitions";
import type { ApplicationProfile, ApplicationStage } from "../types";

const schema = z.object({
  targetStage: z.string().min(1, "Select a stage."),
  reason: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function StageTransitionPanel({
  application,
}: {
  application: ApplicationProfile;
}) {
  const queryClient = useQueryClient();
  const { selectedTeamMember } = useSelectedTeamMember();
  const nextStages = getAllowedNextStages(application.stage);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { targetStage: "", reason: "" },
  });
  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      applicationsApi.moveStage(application.id, {
        targetStage: values.targetStage as ApplicationStage,
        reason: values.reason || undefined,
      }),
    onSuccess: async () => {
      form.reset();
      await queryClient.invalidateQueries({
        queryKey: queryKeys.application(application.id),
      });
      await queryClient.invalidateQueries({
        queryKey: queryKeys.jobApplications(application.jobId),
      });
    },
  });

  return (
    <section className="rounded-ui border border-line bg-white p-5">
      <h2 className="text-lg font-semibold">Stage transition</h2>
      {nextStages.length === 0 ? (
        <p className="mt-2 text-sm text-muted">
          This application is in a terminal stage.
        </p>
      ) : (
        <form
          className="mt-5 space-y-4"
          onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
        >
          {!selectedTeamMember ? (
            <div className="rounded-ui border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Select a team member before changing stage.
            </div>
          ) : null}
          {mutation.error ? <ProblemErrorAlert error={mutation.error} /> : null}
          <Field
            label="Next stage"
            error={form.formState.errors.targetStage?.message}
          >
            <Select {...form.register("targetStage")}>
              <option value="">Choose stage</option>
              {nextStages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Reason">
            <Textarea
              placeholder="Optional"
              {...form.register("reason")}
            />
          </Field>
          <Button
            disabled={!selectedTeamMember || mutation.isPending}
            type="submit"
          >
            {mutation.isPending ? "Updating..." : "Update stage"}
          </Button>
        </form>
      )}
    </section>
  );
}
