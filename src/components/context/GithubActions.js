import axios from "axios";

// Only public data is read, so requests go out without a token. Never add one
// here: anything in this bundle can be read by every visitor.
const github = axios.create({
  baseURL: "https://api.github.com",
  headers: { Accept: "application/vnd.github+json" },
});

export const USERS_PER_PAGE = 30;
export const REPOS_PER_PAGE = 30;
// GitHub never returns more than the first 1,000 search results.
export const MAX_SEARCH_RESULTS = 1000;

// Turn a failed request into something the pages can explain.
const toError = (error) => {
  const { response } = error;
  if (!response) return { kind: "offline" };

  const { status, headers } = response;
  const retryAfter = Number(headers["retry-after"]);
  const outOfRequests = headers["x-ratelimit-remaining"] === "0";

  if (status === 429 || (status === 403 && (outOfRequests || retryAfter))) {
    const reset = Number(headers["x-ratelimit-reset"]);
    let resetAt = null;
    if (retryAfter) resetAt = new Date(Date.now() + retryAfter * 1000);
    else if (outOfRequests && reset) resetAt = new Date(reset * 1000);
    // Round up to the next minute so the time shown is never too early.
    if (resetAt) resetAt = new Date(Math.ceil(resetAt / 60000) * 60000);
    return { kind: "rate-limit", resetAt };
  }
  if (status === 404) return { kind: "not-found" };
  if (status === 422) return { kind: "bad-query" };
  return { kind: "server" };
};

const get = async (url, params, signal) => {
  try {
    const response = await github.get(url, { params, signal });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    throw toError(error);
  }
};

export const isCancelled = axios.isCancel;

// Get search results
export const searchUsers = async (text, page, signal) => {
  const data = await get(
    "/search/users",
    { q: text, page, per_page: USERS_PER_PAGE },
    signal
  );
  return { users: data.items, total: data.total_count };
};

export const getRepos = (login, page, signal) =>
  get(
    `/users/${encodeURIComponent(login)}/repos`,
    { sort: "pushed", page, per_page: REPOS_PER_PAGE },
    signal
  );

// Get user and repos
export const getUserAndRepos = async (login, signal) => {
  const [user, repos] = await Promise.all([
    get(`/users/${encodeURIComponent(login)}`, undefined, signal),
    getRepos(login, 1, signal),
  ]);
  return { user, repos };
};
