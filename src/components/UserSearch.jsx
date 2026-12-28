import { useEffect, useRef, useState } from "react";
import { FaSearch } from "react-icons/fa";
import Identicon from "./Identicon";

function UserSearch({ query, onSearch, onClear }) {
  const [text, setText] = useState(query);
  const [isEmpty, setIsEmpty] = useState(false);
  const input = useRef(null);

  // Keep the box in step with the address bar, e.g. after Back.
  useEffect(() => {
    setText(query);
    setIsEmpty(false);
  }, [query]);

  const handleChange = (e) => {
    setText(e.target.value);
    setIsEmpty(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setIsEmpty(true);
      input.current.focus();
      return;
    }
    onSearch(trimmed);
  };

  const handleClear = () => {
    setText("");
    onClear();
    input.current.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="search-form" role="search" noValidate>
      <label htmlFor="user-search">Username or name</label>
      <div className="search-row">
        <Identicon seed={text.trim().toLowerCase() || "github finder"} size={60} />
        <input
          id="user-search"
          ref={input}
          value={text}
          onChange={handleChange}
          type="text"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          enterKeyHint="search"
          aria-invalid={isEmpty}
          aria-describedby={isEmpty ? "search-error" : undefined}
        />
        <button type="submit" className="btn search-btn">
          <FaSearch aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
      <div className="search-foot">
        {isEmpty && (
          <p id="search-error" role="alert">
            Type a username or name first.
          </p>
        )}
        {query && !isEmpty && (
          <button type="button" className="text-btn" onClick={handleClear}>
            Clear search
          </button>
        )}
      </div>
    </form>
  );
}

export default UserSearch;
