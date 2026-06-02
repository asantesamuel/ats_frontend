import { Link } from "react-router-dom";
import type { Job } from "../types";

export function JobSummary({
  job,
  action,
}: {
  job: Job;
  action: "candidate" | "team";
}) {
  const href =
    action === "candidate"
      ? `/jobs/${job.id}`
      : `/team/jobs/${job.id}/applications`;

  return (
    <article className="rounded-ui border border-line bg-white p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">{job.title}</h2>
          <p className="mt-1 text-sm text-muted">{job.location}</p>
          <p className="mt-3 line-clamp-2 text-sm">{job.description}</p>
        </div>
        <span className="w-fit rounded-ui bg-panel px-3 py-1 text-xs font-medium">
          {job.status}
        </span>
      </div>
      <Link
        className="mt-4 inline-flex min-h-10 items-center justify-center rounded-ui border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel"
        to={href}
      >
        {action === "candidate" ? "View job" : "View applications"}
      </Link>
    </article>
  );
}
