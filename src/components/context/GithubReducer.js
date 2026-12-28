export const initialState = {
  // status is "idle", "loading", "loading-more", "done" or "error"
  search: { query: "", status: "idle", users: [], total: 0, page: 0, error: null },
  profile: { login: "", status: "idle", user: null, repos: [], page: 0, error: null },
};

// Pages can overlap if GitHub's data changes between two requests.
const addNew = (list, extra) => {
  const known = new Set(list.map((item) => item.id));
  return [...list, ...extra.filter((item) => !known.has(item.id))];
};

const githubReducer = (state, action) => {
  const { search, profile } = state;

  switch (action.type) {
    case "SEARCH_START":
      return {
        ...state,
        search: { ...initialState.search, query: action.query, status: "loading" },
      };
    case "SEARCH_MORE":
      return { ...state, search: { ...search, status: "loading-more", error: null } };
    case "SEARCH_DONE":
      return {
        ...state,
        search: {
          ...search,
          status: "done",
          users: addNew(search.users, action.payload.users),
          total: action.payload.total,
          page: search.page + 1,
        },
      };
    case "SEARCH_ERROR":
      return { ...state, search: { ...search, status: "error", error: action.error } };
    case "CLEAR_USERS":
      return { ...state, search: initialState.search };

    case "PROFILE_START":
      return {
        ...state,
        profile: { ...initialState.profile, login: action.login, status: "loading" },
      };
    case "PROFILE_DONE":
      return {
        ...state,
        profile: { ...profile, ...action.payload, status: "done", page: 1 },
      };
    case "REPOS_MORE":
      return { ...state, profile: { ...profile, status: "loading-more", error: null } };
    case "REPOS_DONE":
      return {
        ...state,
        profile: {
          ...profile,
          status: "done",
          repos: addNew(profile.repos, action.payload),
          page: profile.page + 1,
        },
      };
    case "PROFILE_ERROR":
      return { ...state, profile: { ...profile, status: "error", error: action.error } };
    default:
      return state;
  }
};

export default githubReducer;
