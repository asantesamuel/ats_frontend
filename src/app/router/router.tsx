import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../layout/AppLayout";
import { ApplicantProfilePage } from "../../features/applications/pages/ApplicantProfilePage";
import { ApplicationFormPage } from "../../features/applications/pages/ApplicationFormPage";
import { ApplicationSubmittedPage } from "../../features/applications/pages/ApplicationSubmittedPage";
import { JobApplicationsPage } from "../../features/applications/pages/JobApplicationsPage";
import { CreateJobPage } from "../../features/jobs/pages/CreateJobPage";
import { JobDetailPage } from "../../features/jobs/pages/JobDetailPage";
import { JobListPage } from "../../features/jobs/pages/JobListPage";
import { TeamJobsPage } from "../../features/jobs/pages/TeamJobsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/jobs" replace /> },
      { path: "jobs", element: <JobListPage /> },
      { path: "jobs/:jobId", element: <JobDetailPage /> },
      { path: "jobs/:jobId/apply", element: <ApplicationFormPage /> },
      {
        path: "applications/submitted/:applicationId",
        element: <ApplicationSubmittedPage />,
      },
      { path: "team", element: <Navigate to="/team/jobs" replace /> },
      { path: "team/jobs", element: <TeamJobsPage /> },
      { path: "team/jobs/new", element: <CreateJobPage /> },
      {
        path: "team/jobs/:jobId/applications",
        element: <JobApplicationsPage />,
      },
      {
        path: "team/applications/:applicationId",
        element: <ApplicantProfilePage />,
      },
      {
        path: "*",
        element: (
          <main className="mx-auto max-w-4xl px-6 py-12">
            <h1 className="text-2xl font-semibold">Page not found</h1>
            <p className="mt-2 text-muted">The requested page is unavailable.</p>
          </main>
        ),
      },
    ],
  },
]);
