import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../../shared/api/queryKeys";
import {
  EmptyState,
  LoadingState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { jobsApi } from "../api/jobsApi";
import { JobSummary } from "../components/JobSummary";

export function JobListPage() {
  const jobsQuery = useQuery({
    queryKey: queryKeys.jobs,
    queryFn: jobsApi.listOpenJobs,
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-2xl font-semibold">Open jobs</h1>
      <p className="mt-2 text-muted">Find a role and submit your application.</p>

      <div className="mt-6 space-y-4">
        {jobsQuery.isLoading ? <LoadingState label="Loading jobs..." /> : null}
        {jobsQuery.error ? <ProblemErrorAlert error={jobsQuery.error} /> : null}
        {jobsQuery.data?.items.length === 0 ? (
          <EmptyState
            title="No open jobs"
            body="There are no roles accepting applications right now."
          />
        ) : null}
        {jobsQuery.data?.items.map((job) => (
          <JobSummary action="candidate" job={job} key={job.id} />
        ))}
      </div>
    </main>
  );
}
