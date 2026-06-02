export type JobStatus = "Open" | "Closed";

export type Job = {
  id: string;
  title: string;
  description: string;
  location: string;
  status: JobStatus;
};

export type CreateJobRequest = {
  title: string;
  description: string;
  location: string;
};

export type PagedResponse<T> = {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
};
