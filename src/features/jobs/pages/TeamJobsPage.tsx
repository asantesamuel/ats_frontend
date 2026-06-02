import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { queryKeys } from "../../../shared/api/queryKeys";
import {
  EmptyState,
  LoadingState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { jobsApi } from "../api/jobsApi";
import { JobSummary } from "../components/JobSummary";

export function TeamJobsPage() {
  const jobsQuery = useQuery({
    queryKey: ["team", ...queryKeys.jobs],
    queryFn: jobsApi.listTeamJobs,
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Team jobs</h1>
          <p className="mt-2 text-muted">Manage jobs and review applications.</p>
        </div>
        <Link
          className="inline-flex min-h-10 items-center justify-center rounded-ui bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          to="/team/jobs/new"
        >
          Create job
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {jobsQuery.isLoading ? <LoadingState label="Loading jobs..." /> : null}
        {jobsQuery.error ? <ProblemErrorAlert error={jobsQuery.error} /> : null}
        {jobsQuery.data?.items.length === 0 ? (
          <EmptyState title="No jobs" body="Create the first job to begin." />
        ) : null}
        {jobsQuery.data?.items.map((job) => (
          <JobSummary action="team" job={job} key={job.id} />
        ))}
      </div>
    </main>
  );
}
