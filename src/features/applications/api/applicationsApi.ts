import { apiRequest } from "../../../shared/api/httpClient";
import type { PagedResponse } from "../../jobs/types";
import type {
  ApplicationProfile,
  ApplicationSummary,
  MoveStageRequest,
  SubmitApplicationRequest,
} from "../types";

export const applicationsApi = {
  submitApplication(jobId: string, request: SubmitApplicationRequest) {
    return apiRequest<ApplicationSummary>(`/api/jobs/${jobId}/applications`, {
      method: "POST",
      body: request,
    });
  },

  listForJob(jobId: string) {
    return apiRequest<PagedResponse<ApplicationSummary>>(
      `/api/jobs/${jobId}/applications?page=1&pageSize=20`,
      { includeTeamMember: true },
    );
  },

  getProfile(applicationId: string) {
    return apiRequest<ApplicationProfile>(`/api/applications/${applicationId}`, {
      includeTeamMember: true,
    });
  },

  moveStage(applicationId: string, request: MoveStageRequest) {
    return apiRequest<ApplicationSummary>(`/api/applications/${applicationId}/stage`, {
      method: "PATCH",
      body: request,
      includeTeamMember: true,
    });
  },
};
