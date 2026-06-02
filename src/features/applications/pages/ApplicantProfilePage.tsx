import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { queryKeys } from "../../../shared/api/queryKeys";
import {
  LoadingState,
  NotFoundState,
  ProblemErrorAlert,
} from "../../../shared/components/PageState";
import { applicationsApi } from "../api/applicationsApi";
import { ProfileHeader } from "../components/ProfileHeader";
import { StageTransitionPanel } from "../components/StageTransitionPanel";

export function ApplicantProfilePage() {
  const { applicationId } = useParams<{ applicationId: string }>();
  const applicationQuery = useQuery({
    queryKey: queryKeys.application(applicationId ?? ""),
    queryFn: () => applicationsApi.getProfile(applicationId!),
    enabled: Boolean(applicationId),
  });

  if (!applicationId) {
    return <NotFoundState to="/team/jobs" />;
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <Link className="text-sm font-medium text-brand hover:underline" to="/team/jobs">
        Back to team jobs
      </Link>
      <div className="mt-5 space-y-5">
        {applicationQuery.isLoading ? (
          <LoadingState label="Loading applicant..." />
        ) : null}
        {applicationQuery.error ? (
          <ProblemErrorAlert error={applicationQuery.error} />
        ) : null}
        {applicationQuery.data ? (
          <>
            <ProfileHeader application={applicationQuery.data} />
            <StageTransitionPanel application={applicationQuery.data} />
          </>
        ) : null}
      </div>
    </main>
  );
}
