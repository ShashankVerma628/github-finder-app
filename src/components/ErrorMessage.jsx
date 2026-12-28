const time = (date) =>
  date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

const describe = (error) => {
  switch (error.kind) {
    case "rate-limit":
      return {
        title: "GitHub's request limit is used up",
        text: `GitHub only allows a small number of searches and profile views without signing in. ${
          error.resetAt
            ? `You can try again at ${time(error.resetAt)}.`
            : "Wait a minute, then try again."
        }`,
      };
    case "bad-query":
      return {
        title: "GitHub couldn't read that search",
        text: "Check for a typo in filters such as location: or language:, or search for a plain name.",
      };
    case "offline":
      return {
        title: "Couldn't reach GitHub",
        text: "Check your internet connection, then try again.",
      };
    default:
      return {
        title: "GitHub returned an error",
        text: "The problem is on GitHub's side. Try again in a moment.",
      };
  }
};

function ErrorMessage({ error, onRetry }) {
  const { title, text } = describe(error);

  return (
    <div className="message" role="alert">
      <h2>{title}</h2>
      <p>{text}</p>
      {error.kind !== "bad-query" && (
        <button type="button" className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
