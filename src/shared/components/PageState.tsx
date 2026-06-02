import { Link } from "react-router-dom";
import { ApiError } from "../api/httpClient";

export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return <p className="py-8 text-sm text-muted">{label}</p>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-ui border border-dashed border-line bg-panel px-5 py-8">
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted">{body}</p>
    </div>
  );
}

export function ProblemErrorAlert({ error }: { error: unknown }) {
  const message =
    error instanceof ApiError
      ? error.detail
      : "Something went wrong. Please try again.";

  return (
    <div className="rounded-ui border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
      {message}
    </div>
  );
}

export function NotFoundState({ to = "/jobs" }: { to?: string }) {
  return (
    <div className="py-10">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted">The requested record is unavailable.</p>
      <Link
        className="mt-5 inline-flex min-h-10 items-center justify-center rounded-ui border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition hover:bg-panel"
        to={to}
      >
        Go back
      </Link>
    </div>
  );
}
