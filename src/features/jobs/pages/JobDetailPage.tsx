import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { queryKeys } from "../../../shared/api/queryKeys";
import {
  LoadingState,
  NotFoundState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { jobsApi } from "../api/jobsApi";

export function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const jobQuery = useQuery({
    queryKey: queryKeys.job(jobId ?? ""),
    queryFn: () => jobsApi.getJob(jobId!),
    enabled: Boolean(jobId),
  });

  if (!jobId) {
    return <NotFoundState />;
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      {jobQuery.isLoading ? <LoadingState label="Loading job..." /> : null}
      {jobQuery.error ? <ProblemErrorAlert error={jobQuery.error} /> : null}
      {jobQuery.data ? (
        <>
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold">{jobQuery.data.title}</h1>
              <p className="mt-2 text-muted">{jobQuery.data.location}</p>
            </div>
            <span className="w-fit rounded-ui bg-panel px-3 py-1 text-xs font-medium">
              {jobQuery.data.status}
            </span>
          </div>
          <p className="mt-8 whitespace-pre-wrap leading-7">
            {jobQuery.data.description}
          </p>
          {jobQuery.data.status === "Open" ? (
            <Link
              className="mt-8 inline-flex min-h-10 items-center justify-center rounded-ui bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              to={`/jobs/${jobQuery.data.id}/apply`}
            >
              Apply now
            </Link>
          ) : null}
        </>
      ) : null}
    </main>
  );
}
