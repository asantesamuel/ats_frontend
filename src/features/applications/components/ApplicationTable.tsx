import { Link } from "react-router-dom";
import type { ApplicationSummary } from "../types";

export function ApplicationTable({
  applications,
}: {
  applications: ApplicationSummary[];
}) {
  return (
    <div className="overflow-hidden rounded-ui border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-panel text-xs uppercase text-muted">
          <tr>
            <th className="px-4 py-3 font-semibold">Candidate</th>
            <th className="px-4 py-3 font-semibold">Email</th>
            <th className="px-4 py-3 font-semibold">Stage</th>
            <th className="px-4 py-3 font-semibold">Applied</th>
            <th className="px-4 py-3 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr className="border-t border-line" key={application.id}>
              <td className="px-4 py-3 font-medium">
                {application.candidateName}
              </td>
              <td className="px-4 py-3 text-muted">
                {application.candidateEmail}
              </td>
              <td className="px-4 py-3">{application.stage}</td>
              <td className="px-4 py-3 text-muted">
                {new Date(application.appliedAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <Link
                  className="font-medium text-brand hover:underline"
                  to={`/team/applications/${application.id}`}
                >
                  Open
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
