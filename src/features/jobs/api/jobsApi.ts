import { apiRequest } from "../../../shared/api/httpClient";
import type { CreateJobRequest, Job, PagedResponse } from "../types";

export const jobsApi = {
  listOpenJobs() {
    return apiRequest<PagedResponse<Job>>("/api/jobs?status=open&page=1&pageSize=20");
  },

  listTeamJobs() {
    return apiRequest<PagedResponse<Job>>("/api/jobs?page=1&pageSize=20");
  },

  getJob(jobId: string) {
    return apiRequest<Job>(`/api/jobs/${jobId}`);
  },

  createJob(request: CreateJobRequest) {
    return apiRequest<Job>("/api/jobs", {
      method: "POST",
      body: request,
      includeTeamMember: true,
    });
  },
};
