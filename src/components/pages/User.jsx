import { useCallback, useContext, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  FaBuilding,
  FaEnvelope,
  FaGithub,
  FaLink,
  FaMapMarkerAlt,
  FaTwitter,
} from "react-icons/fa";
import GithubContext from "../context/GithubContext";
import { getRepos, getUserAndRepos, REPOS_PER_PAGE } from "../context/GithubActions";
import ErrorMessage from "../ErrorMessage";
import Loading from "../Loading";
import Repo from "../Repo";
import { avatar, date, number, website } from "../format";
import usePageTitle from "../usePageTitle";
import useRequest from "../useRequest";

function BackLink() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // Going back in history returns to the same place in the results.
  const handleClick = (e) => {
    if (!state?.fromSearch || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    navigate(-1);
  };

  return (
    <Link to="/" className="back-link" onClick={handleClick}>
      {state?.fromSearch ? "Back to results" : "Search for someone else"}
    </Link>
  );
}

function Contact({ user }) {
  const { company, location, blog, twitter_username, email, html_url } = user;
  const site = blog && website(blog);

  return (
    <ul className="contact">
      {company && (
        <li>
          <FaBuilding title="Company" /> <span>{company}</span>
        </li>
      )}
      {location && (
        <li>
          <FaMapMarkerAlt title="Location" /> <span>{location}</span>
        </li>
      )}
      {blog && (
        <li>
          <FaLink title="Website" />{" "}
          {site ? (
            <a href={site.href} target="_blank" rel="noreferrer">
              {site.label}
            </a>
          ) : (
            <span>{blog}</span>
          )}
        </li>
      )}
      {twitter_username && (
        <li>
          <FaTwitter title="Twitter" />{" "}
          <a
            href={`https://twitter.com/${twitter_username}`}
            target="_blank"
            rel="noreferrer"
          >
            @{twitter_username}
          </a>
        </li>
      )}
      {email && (
        <li>
          <FaEnvelope title="Email" /> <a href={`mailto:${email}`}>{email}</a>
        </li>
      )}
      <li>
        <FaGithub aria-hidden="true" />{" "}
        <a href={html_url} target="_blank" rel="noreferrer">
          View on GitHub
        </a>
      </li>
    </ul>
  );
}

function User() {
  const { login } = useParams();
  const { profile, dispatch } = useContext(GithubContext);
  const { run, cancel } = useRequest();
  const { user, repos, status, error } = profile;

  const load = useCallback(() => {
    dispatch({ type: "PROFILE_START", login });
    run(
      (signal) => getUserAndRepos(login, signal),
      (payload) => dispatch({ type: "PROFILE_DONE", payload }),
      (error) => dispatch({ type: "PROFILE_ERROR", error })
    );
  }, [dispatch, login, run]);

  const isLoaded = profile.login === login && user;
  useEffect(() => {
    if (!isLoaded) load();
    return cancel;
    // isLoaded is only checked when the login changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [login]);

  const loadMore = () => {
    if (status === "loading-more") return;
    dispatch({ type: "REPOS_MORE" });
    run(
      (signal) => getRepos(login, profile.page + 1, signal),
      (payload) => dispatch({ type: "REPOS_DONE", payload }),
      (error) => dispatch({ type: "PROFILE_ERROR", error })
    );
  };

  const isMissing = profile.login === login && error?.kind === "not-found";
  usePageTitle(isMissing ? "User not found" : login);

  if (!isLoaded) {
    let content = <Loading>Loading {login}</Loading>;
    if (isMissing) {
      content = (
        <div className="message" role="alert">
          <h1>There is no GitHub user called “{login}”</h1>
          <p>The account may have been renamed or deleted.</p>
          <Link to={`/?q=${encodeURIComponent(login)}`} className="btn">
            Search for “{login}”
          </Link>
        </div>
      );
    } else if (profile.login === login && status === "error") {
      content = <ErrorMessage error={error} onRetry={load} />;
    }
    return (
      <div className="container page">
        <BackLink />
        {content}
      </div>
    );
  }

  const stats = [
    ["Repositories", user.public_repos],
    ["Gists", user.public_gists],
    ["Followers", user.followers],
    ["Following", user.following],
  ];
  const hasMore = profile.page * REPOS_PER_PAGE < user.public_repos;

  return (
    <div className="container page">
      <BackLink />
      <div className="profile">
        <aside className="profile-side">
          <div className="profile-id">
            <img
              className="profile-avatar"
              src={avatar(user.avatar_url, 480)}
              alt=""
              width="240"
              height="240"
            />
            <div>
              <h1>{user.name || user.login}</h1>
              {user.name && <p className="profile-login">{user.login}</p>}
              {user.hireable && <p className="hireable">Available for hire</p>}
            </div>
          </div>
          {user.bio && <p className="bio">{user.bio}</p>}
          <Contact user={user} />
          <p className="muted">Joined {date(user.created_at)}</p>
        </aside>

        <div className="profile-main">
          <dl className="stats">
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{number(value)}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="repos-title">
            <div className="section-head">
              <h2 id="repos-title">Repositories</h2>
              {repos.length > 1 && <p className="muted">Latest activity first</p>}
            </div>
            {repos.length === 0 ? (
              <p className="muted no-repos">{user.login} has no public repositories.</p>
            ) : (
              <ul className="repo-list">
                {repos.map((repo) => (
                  <Repo key={repo.id} repo={repo} />
                ))}
              </ul>
            )}
            {status === "error" && <ErrorMessage error={error} onRetry={loadMore} />}
            {hasMore && status !== "error" && (
              <button
                type="button"
                className="btn btn-plain more-btn"
                onClick={loadMore}
                aria-disabled={status === "loading-more"}
              >
                {status === "loading-more"
                  ? "Loading more repositories"
                  : "Show more repositories"}
              </button>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default User;
