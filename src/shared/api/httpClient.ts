import { getSelectedTeamMemberId } from "../../features/team-members/state/teamMemberStore";

const DEFAULT_API_BASE_URL = "";
const DEFAULT_TIMEOUT_MS = 10_000;

export type ProblemDetails = {
  status: number;
  title: string;
  detail: string;
};

export class ApiError extends Error {
  readonly status: number;
  readonly title: string;
  readonly detail: string;

  constructor(problem: ProblemDetails) {
    super(problem.detail || problem.title);
    this.name = "ApiError";
    this.status = problem.status;
    this.title = problem.title;
    this.detail = problem.detail;
  }
}

type ApiRequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "PUT";
  body?: unknown;
  includeTeamMember?: boolean;
  signal?: AbortSignal;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL;

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const headers = new Headers();
  headers.set("Accept", "application/json");

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (options.includeTeamMember) {
    const teamMemberId = getSelectedTeamMemberId();
    if (teamMemberId) {
      headers.set("X-Team-Member-Id", teamMemberId);
    }
  }

  const timeoutController = new AbortController();
  const timeoutId = window.setTimeout(
    () => timeoutController.abort(),
    DEFAULT_TIMEOUT_MS,
  );

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      signal: options.signal ?? timeoutController.signal,
    });

    if (!response.ok) {
      throw new ApiError(await parseProblem(response));
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError({
      status: 0,
      title: "Network error",
      detail: "The API is unavailable. Check that the backend is running.",
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function parseProblem(response: Response): Promise<ProblemDetails> {
  try {
    const body = (await response.json()) as Partial<ProblemDetails>;
    return {
      status: body.status ?? response.status,
      title: body.title ?? response.statusText,
      detail: body.detail ?? "Something went wrong. Please try again.",
    };
  } catch {
    return {
      status: response.status,
      title: response.statusText || "Request failed",
      detail: "Something went wrong. Please try again.",
    };
  }
}
