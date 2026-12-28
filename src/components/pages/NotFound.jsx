import { Link } from "react-router-dom";
import usePageTitle from "../usePageTitle";

// "404" drawn on the same pixel grid as the avatar tiles.
const PIXELS = ["#.#.###.#.#", "#.#.#.#.#.#", "###.#.#.###", "..#.#.#...#", "..#.###...#"];

function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className="container page not-found">
      <svg viewBox="0 0 11 5" shapeRendering="crispEdges" aria-hidden="true">
        {PIXELS.flatMap((row, y) =>
          [...row].map(
            (cell, x) =>
              cell === "#" && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
          )
        )}
      </svg>
      <h1>This page doesn't exist</h1>
      <p>The link may be wrong, or the page may have moved.</p>
      <Link to="/" className="btn">
        Go to search
      </Link>
    </div>
  );
}

export default NotFound;
