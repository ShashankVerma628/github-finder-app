import { count, date } from "./format";

function Repo({ repo }) {
  const {
    archived,
    created_at,
    default_branch,
    description,
    fork,
    forks_count,
    html_url,
    language,
    name,
    stargazers_count,
    visibility,
  } = repo;

  const tags = [visibility, fork && "fork", archived && "archived"].filter(Boolean);

  return (
    <li className="repo">
      <div className="repo-main">
        <h3>
          <a href={html_url} target="_blank" rel="noreferrer">
            {name}
          </a>
          <span className="repo-tags">{tags.join(", ")}</span>
        </h3>
        {description && <p className="repo-description">{description}</p>}
        <p className="repo-facts muted">
          {language && <span>{language}</span>}
          <span>Branch {default_branch}</span>
          <span>Created {date(created_at)}</span>
        </p>
      </div>
      <p className="repo-counts">
        <span>{count(stargazers_count, "star")}</span>
        <span>{count(forks_count, "fork")}</span>
      </p>
    </li>
  );
}

export default Repo;
