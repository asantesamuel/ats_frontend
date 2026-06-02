import { Link, useParams } from "react-router-dom";

export function ApplicationSubmittedPage() {
  const { applicationId } = useParams<{ applicationId: string }>();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Application submitted</h1>
      <p className="mt-2 text-muted">
        Thank you. Your application has been received.
      </p>
      {applicationId ? (
        <p className="mt-4 rounded-ui bg-panel px-4 py-3 text-sm">
          Reference: {applicationId}
        </p>
      ) : null}
      <Link
        className="mt-6 inline-flex min-h-10 items-center justify-center rounded-ui border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel"
        to="/jobs"
      >
        Back to jobs
      </Link>
    </main>
  );
}
