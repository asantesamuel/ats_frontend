export type ApplicationStage =
  | "Applied"
  | "Screening"
  | "Interview"
  | "Offer"
  | "Hired"
  | "Rejected";

export type ApplicationSummary = {
  id: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  stage: ApplicationStage;
  appliedAt: string;
};

export type ApplicationProfile = ApplicationSummary & {
  coverLetter: string;
};

export type SubmitApplicationRequest = {
  candidateName: string;
  candidateEmail: string;
  coverLetter: string;
};

export type MoveStageRequest = {
  targetStage: ApplicationStage;
  reason?: string;
};
