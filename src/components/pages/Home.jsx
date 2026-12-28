import { useCallback, useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import UserResults from "../UserResults";
import UserSearch from "../UserSearch";
import GithubContext from "../context/GithubContext";
import { searchUsers } from "../context/GithubActions";
import usePageTitle from "../usePageTitle";
import useRequest from "../useRequest";

const EXAMPLES = [
  { query: "torvalds", meaning: "a username" },
  { query: "Dan Abramov", meaning: "a full name" },
  { query: "location:Delhi language:javascript", meaning: "people in Delhi who write JavaScript" },
  { query: "followers:>50000", meaning: "people with more than 50,000 followers" },
];

function Home() {
  const [params, setParams] = useSearchParams();
  const { search, dispatch } = useContext(GithubContext);
  const { run, cancel } = useRequest();
  const query = (params.get("q") || "").trim();

  usePageTitle(query && `Search: ${query}`);

  const load = useCallback(
    (page) => {
      dispatch(page === 1 ? { type: "SEARCH_START", query } : { type: "SEARCH_MORE" });
      run(
        (signal) => searchUsers(query, page, signal),
        (payload) => dispatch({ type: "SEARCH_DONE", payload }),
        (error) => dispatch({ type: "SEARCH_ERROR", error })
      );
    },
    [dispatch, query, run]
  );

  // The query lives in the address bar, so Back, refresh and shared links work.
  // Results already loaded for it are shown again without another request.
  const isLoaded = search.query === query && search.page > 0;
  useEffect(() => {
    if (!query) {
      cancel();
      dispatch({ type: "CLEAR_USERS" });
    } else if (!isLoaded) {
      load(1);
    }
    return cancel;
    // isLoaded is only checked when the query changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleSearch = (text) => {
    if (text === query) load(1);
    else setParams({ q: text });
  };

  const handleMore = () => {
    if (search.status !== "loading-more") load(search.page + 1);
  };

  return (
    <>
      <div className="band">
        <div className="container">
          <h1>Look someone up on GitHub</h1>
          <UserSearch query={query} onSearch={handleSearch} onClear={() => setParams({})} />
        </div>
      </div>
      <div className="container page">
        {query ? (
          <UserResults search={search} onRetry={() => load(1)} onMore={handleMore} />
        ) : (
          <section className="examples" aria-labelledby="examples-title">
            <h2 id="examples-title">Things you can search for</h2>
            <ul>
              {EXAMPLES.map((example) => (
                <li key={example.query}>
                  <button
                    type="button"
                    className="text-btn"
                    onClick={() => handleSearch(example.query)}
                  >
                    {example.query}
                  </button>
                  <span className="muted">{example.meaning}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

export default Home;
