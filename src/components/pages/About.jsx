import usePageTitle from "../usePageTitle";

function About() {
  usePageTitle("About");

  return (
    <div className="container page prose">
      <h1>About this app</h1>
      <p>
        I made GitHub Finder to learn React. Search for a person by username or
        name to see their profile, their links and their public repositories.
      </p>
      <p>
        The idea came from{" "}
        <a
          href="https://github.com/bradtraversy/github-finder"
          target="_blank"
          rel="noreferrer"
        >
          Brad Traversy's GitHub Finder
        </a>
        . The code here is my own, written from scratch. Thanks to Brad for the
        idea.
      </p>
      <h2>Why it sometimes asks you to wait</h2>
      <p>
        The app reads GitHub's public data without signing in. GitHub limits how
        many of those requests each visitor can make, so after a lot of searches
        you may need to wait before trying again.
      </p>
      <h2>Who made it</h2>
      <p>
        Shashank Verma. You can see my other projects on{" "}
        <a href="https://github.com/ShashankVerma628" target="_blank" rel="noreferrer">
          my GitHub profile
        </a>
        .
      </p>
    </div>
  );
}

export default About;
