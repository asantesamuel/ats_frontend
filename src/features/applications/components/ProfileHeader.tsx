import type { ApplicationProfile } from "../types";

export function ProfileHeader({
  application,
}: {
  application: ApplicationProfile;
}) {
  return (
    <section className="rounded-ui border border-line bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">
            {application.candidateName}
          </h1>
          <p className="mt-1 text-sm text-muted">{application.candidateEmail}</p>
          <p className="mt-1 text-sm text-muted">
            Applied {new Date(application.appliedAt).toLocaleString()}
          </p>
        </div>
        <span className="w-fit rounded-ui bg-panel px-3 py-1 text-xs font-medium">
          {application.stage}
        </span>
      </div>
      <div className="mt-6">
        <h2 className="text-sm font-semibold uppercase text-muted">Cover letter</h2>
        <p className="mt-2 whitespace-pre-wrap leading-7">
          {application.coverLetter || "No cover letter provided."}
        </p>
      </div>
    </section>
  );
}
