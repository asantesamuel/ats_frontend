import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { Button } from "../../../shared/components/Button";
import {
  Field,
  Input,
  Textarea,
} from "../../../shared/components/FormControls";
import { ProblemErrorAlert } from "../../../shared/components/PageState";
import { useSelectedTeamMember } from "../../team-members/state/useSelectedTeamMember";
import { jobsApi } from "../api/jobsApi";

const schema = z.object({
  title: z.string().min(1, "Title is required."),
  description: z.string().min(1, "Description is required."),
  location: z.string().min(1, "Location is required."),
});

type FormValues = z.infer<typeof schema>;

export function CreateJobPage() {
  const navigate = useNavigate();
  const { selectedTeamMember } = useSelectedTeamMember();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", description: "", location: "" },
  });
  const mutation = useMutation({
    mutationFn: jobsApi.createJob,
    onSuccess: (job) => navigate(`/team/jobs/${job.id}/applications`),
  });

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <h1 className="text-2xl font-semibold">Create job</h1>
      <p className="mt-2 text-muted">Create an open job for candidates to apply to.</p>

      {!selectedTeamMember ? (
        <div className="mt-6 rounded-ui border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Select a team member before creating a job.
        </div>
      ) : null}

      <form
        className="mt-6 space-y-5"
        onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
      >
        {mutation.error ? <ProblemErrorAlert error={mutation.error} /> : null}
        <Field label="Title" error={form.formState.errors.title?.message}>
          <Input {...form.register("title")} />
        </Field>
        <Field
          label="Location"
          error={form.formState.errors.location?.message}
        >
          <Input {...form.register("location")} />
        </Field>
        <Field
          label="Description"
          error={form.formState.errors.description?.message}
        >
          <Textarea {...form.register("description")} />
        </Field>
        <Button disabled={!selectedTeamMember || mutation.isPending} type="submit">
          {mutation.isPending ? "Creating..." : "Create job"}
        </Button>
      </form>
    </main>
  );
}
