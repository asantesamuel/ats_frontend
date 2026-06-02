import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { queryKeys } from "../../../shared/api/queryKeys";
import {
  EmptyState,
  LoadingState,
  NotFoundState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { jobsApi } from "../../jobs/api/jobsApi";
import { applicationsApi } from "../api/applicationsApi";
import { ApplicationTable } from "../components/ApplicationTable";

export function JobApplicationsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const jobQuery = useQuery({
    queryKey: queryKeys.job(jobId ?? ""),
    queryFn: () => jobsApi.getJob(jobId!),
    enabled: Boolean(jobId),
  });
  const applicationsQuery = useQuery({
    queryKey: queryKeys.jobApplications(jobId ?? ""),
    queryFn: () => applicationsApi.listForJob(jobId!),
    enabled: Boolean(jobId),
  });

  if (!jobId) {
    return <NotFoundState to="/team/jobs" />;
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <Link className="text-sm font-medium text-brand hover:underline" to="/team/jobs">
        Back to team jobs
      </Link>
      {jobQuery.data ? (
        <div className="mt-4">
          <h1 className="text-2xl font-semibold">{jobQuery.data.title}</h1>
          <p className="mt-2 text-muted">Applications for this job.</p>
        </div>
      ) : null}
      {jobQuery.error ? <div className="mt-4"><ProblemErrorAlert error={jobQuery.error} /></div> : null}

      <div className="mt-6">
        {applicationsQuery.isLoading ? (
          <LoadingState label="Loading applications..." />
        ) : null}
        {applicationsQuery.error ? (
          <ProblemErrorAlert error={applicationsQuery.error} />
        ) : null}
        {applicationsQuery.data?.items.length === 0 ? (
          <EmptyState
            title="No applications"
            body="Candidates have not applied to this job yet."
          />
        ) : null}
        {applicationsQuery.data?.items.length ? (
          <ApplicationTable applications={applicationsQuery.data.items} />
        ) : null}
      </div>
    </main>
  );
}
