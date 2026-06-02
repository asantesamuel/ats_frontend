import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { queryKeys } from "../../../shared/api/queryKeys";
import { Button } from "../../../shared/components/Button";
import {
  Field,
  Input,
  Textarea,
} from "../../../shared/components/FormControls";
import {
  LoadingState,
  NotFoundState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { jobsApi } from "../../jobs/api/jobsApi";
import { applicationsApi } from "../api/applicationsApi";

const schema = z.object({
  candidateName: z.string().min(1, "Name is required."),
  candidateEmail: z.string().email("Enter a valid email address."),
  coverLetter: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function ApplicationFormPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const jobQuery = useQuery({
    queryKey: queryKeys.job(jobId ?? ""),
    queryFn: () => jobsApi.getJob(jobId!),
    enabled: Boolean(jobId),
  });
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      candidateName: "",
      candidateEmail: "",
      coverLetter: "",
    },
  });
  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      applicationsApi.submitApplication(jobId!, {
        candidateName: values.candidateName,
        candidateEmail: values.candidateEmail,
        coverLetter: values.coverLetter ?? "",
      }),
    onSuccess: (application) =>
      navigate(`/applications/submitted/${application.id}`),
  });

  if (!jobId) {
    return <NotFoundState />;
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      {jobQuery.isLoading ? <LoadingState label="Loading job..." /> : null}
      {jobQuery.error ? <ProblemErrorAlert error={jobQuery.error} /> : null}
      {jobQuery.data ? (
        <>
          <h1 className="text-2xl font-semibold">Apply for {jobQuery.data.title}</h1>
          <p className="mt-2 text-muted">{jobQuery.data.location}</p>
          <form
            className="mt-6 space-y-5"
            onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
          >
            {mutation.error ? <ProblemErrorAlert error={mutation.error} /> : null}
            <Field
              label="Name"
              error={form.formState.errors.candidateName?.message}
            >
              <Input {...form.register("candidateName")} />
            </Field>
            <Field
              label="Email"
              error={form.formState.errors.candidateEmail?.message}
            >
              <Input type="email" {...form.register("candidateEmail")} />
            </Field>
            <Field label="Cover letter">
              <Textarea {...form.register("coverLetter")} />
            </Field>
            <Button disabled={mutation.isPending} type="submit">
              {mutation.isPending ? "Submitting..." : "Submit application"}
            </Button>
          </form>
        </>
      ) : null}
    </main>
  );
}
