export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const TOKEN_KEY = "mustaqil-token";

/** Read the stored auth token (client only; safe during SSR). */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* storage unavailable */
  }
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
}

class ApiError extends Error {
  constructor(public status: number, message: string, public body?: unknown) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchJson<T>(
  path: string,
  opts: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...rest } = opts;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(rest.headers as Record<string, string> | undefined),
  };
  const effectiveToken = token ?? getToken();
  if (effectiveToken) headers["Authorization"] = `Token ${effectiveToken}`;
  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers,
  });
  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      body = await res.text();
    }
    throw new ApiError(res.status, res.statusText, body);
  }
  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

export interface Subject {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  topic_count: number;
}

export interface Topic {
  id: number;
  name: string;
  order: number;
  question_count: number;
}

export interface QuestionOption {
  id: number;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  difficulty: string;
  topic_name: string;
  subject_name: string;
  options: QuestionOption[];
}

export interface TodayTask {
  id: number;
  date: string;
  completed: boolean;
  created_at: string;
  question: Question | null;
}

export interface LeaderboardEntry {
  username: string;
  current_streak: number;
  rank: number;
}

export interface LeaderboardResponse {
  top: LeaderboardEntry[];
  my_rank: number;
}

export interface ProgressSubject {
  subject_id: number;
  subject_name: string;
  total_attempts: number;
  correct_attempts: number;
  accuracy: number;
  weak_topics: string[];
}

export interface ProgressResponse {
  subjects: ProgressSubject[];
  total_attempts: number;
  total_correct: number;
  overall_accuracy: number;
}

export interface AuthResponse {
  token: string;
  user_id: number;
  username: string;
}

export const api = {
  health: () => fetchJson<{ status: string }>("/api/health/"),

  subjects: () => fetchJson<{ subjects: Subject[] }>("/api/subjects/").then((r) => r.subjects),

  subjectTopics: (slug: string) =>
    fetchJson<{ topics: Topic[] }>(`/api/subjects/${encodeURIComponent(slug)}/topics/`).then((r) => r.topics),

  selectSubject: (slug: string, token: string) =>
    fetchJson<{ selected: string; name: string }>(
      `/api/subjects/${encodeURIComponent(slug)}/select/`,
      { method: "POST", token }
    ),

  todayTask: (token: string) => fetchJson<TodayTask>("/api/tasks/today/", { token }),

  completeTask: (token: string, selectedOptionId: number) =>
    fetchJson<{ completed: boolean; is_correct: boolean; current_streak: number }>(
      "/api/tasks/complete/",
      { method: "POST", token, body: JSON.stringify({ selected_option_id: selectedOptionId }) }
    ),

  streakComplete: (token: string) =>
    fetchJson<{ current_streak: number; last_activity_date: string }>(
      "/api/streak/complete/",
      { method: "POST", token }
    ),

  leaderboard: (token?: string) =>
    fetchJson<LeaderboardResponse>("/api/leaderboard/", token ? { token } : {}),

  register: (username: string, password: string, email?: string) =>
    fetchJson<AuthResponse>("/api/auth/register/", {
      method: "POST",
      body: JSON.stringify({ username, password, email: email || "" }),
    }),

  login: (username: string, password: string) =>
    fetchJson<AuthResponse>("/api/auth/login/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  me: (token?: string) =>
    fetchJson<{
      user_id: number;
      username: string;
      current_streak: number;
      last_activity_date: string | null;
      subscription_plan: string;
    }>("/api/auth/me/", token ? { token } : {}),

  progress: (token: string) =>
    fetchJson<ProgressResponse>("/api/progress/", { token }).then((r) => r),

  // Helpers to map backend subject list into UI preview facts
  toUiFacts(subjects: Subject[]) {
    return {
      subjectCount: subjects.length,
      totalQuestions: subjects.reduce((s, subj) => s + (subj.topic_count || 0), 0),
    };
  },
};

// Graceful fallback: try backend, fall back to mock data if unreachable
let backendAvailable: boolean | null = null;

/** Cached backend reachability after a `withFallback` call (null = not checked). */
export function getBackendStatus(): boolean | null {
  return backendAvailable;
}

async function checkBackend(): Promise<boolean> {
  if (backendAvailable !== null) return backendAvailable;
  try {
    const res = await fetch(`${API_URL}/api/health/`, {
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    backendAvailable = res.ok;
  } catch {
    backendAvailable = false;
  }
  return backendAvailable;
}

export async function withFallback<T>(
  backendCall: () => Promise<T>,
  fallback: T
): Promise<T> {
  const ok = await checkBackend();
  if (!ok) return fallback;
  try {
    return await backendCall();
  } catch {
    return fallback;
  }
}

export { ApiError };
