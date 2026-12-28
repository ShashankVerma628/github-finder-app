import UserItem from "./UserItem";
import Loading from "./Loading";
import ErrorMessage from "./ErrorMessage";
import { MAX_SEARCH_RESULTS } from "./context/GithubActions";
import { count } from "./format";

function UserResults({ search, onRetry, onMore }) {
  const { query, status, users, total, error } = search;

  if (status === "loading") return <Loading>Searching GitHub for “{query}”</Loading>;
  if (status === "error" && users.length === 0) {
    return <ErrorMessage error={error} onRetry={onRetry} />;
  }
  if (status === "idle") return null;

  if (users.length === 0) {
    return (
      <div className="message" role="status">
        <h2>Nobody found for “{query}”</h2>
        <p>Check the spelling, or try just the first part of the username.</p>
      </div>
    );
  }

  const hasMore = users.length < Math.min(total, MAX_SEARCH_RESULTS);

  return (
    <section aria-labelledby="results-title">
      <div className="section-head">
        <h2 id="results-title" role="status">
          {count(total, "account")} for “{query}”
        </h2>
        {total > users.length && (
          <p className="muted">Showing the first {users.length}</p>
        )}
      </div>
      <ul className="user-list">
        {users.map((user) => (
          <UserItem key={user.id} user={user} />
        ))}
      </ul>
      {status === "error" && <ErrorMessage error={error} onRetry={onMore} />}
      {hasMore && status !== "error" && (
        <button
          type="button"
          className="btn btn-plain more-btn"
          onClick={onMore}
          aria-disabled={status === "loading-more"}
        >
          {status === "loading-more" ? "Loading more people" : "Show more people"}
        </button>
      )}
    </section>
  );
}

export default UserResults;
