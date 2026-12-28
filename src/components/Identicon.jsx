// A 5x5 mirrored pixel tile, like the default avatars GitHub gives new accounts.
// The same text always draws the same tile.
const hash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  }
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
};

const filledCells = (seed) => {
  const bits = hash(seed);
  const cells = [];
  for (let col = 0; col < 3; col++) {
    for (let row = 0; row < 5; row++) {
      if ((bits >> (col * 5 + row)) & 1) {
        cells.push([col, row]);
        if (col < 2) cells.push([4 - col, row]);
      }
    }
  }
  return cells;
};

function Identicon({ seed, size }) {
  return (
    <svg
      className="identicon"
      width={size}
      height={size}
      viewBox="0 0 6 6"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect className="identicon-ground" width="6" height="6" />
      {filledCells(seed).map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.5} y={y + 0.5} width="1" height="1" />
      ))}
    </svg>
  );
}

export default Identicon;
