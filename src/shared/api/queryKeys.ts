export const queryKeys = {
  jobs: ["jobs"] as const,
  job: (jobId: string) => ["jobs", jobId] as const,
  jobApplications: (jobId: string) => ["jobs", jobId, "applications"] as const,
  application: (applicationId: string) =>
    ["applications", applicationId] as const,
};
