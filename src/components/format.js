const numbers = new Intl.NumberFormat("en-US");

export const number = (value) => numbers.format(value);

export const count = (value, word) =>
  `${number(value)} ${word}${value === 1 ? "" : "s"}`;

export const date = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Ask GitHub for an avatar close to the size it is shown at.
export const avatar = (url, size) =>
  `${url}${url.includes("?") ? "&" : "?"}s=${size}`;

// People type their website with or without https://, and sometimes not a
// website at all. Returns null when it can't be a safe link.
export const website = (value) => {
  if (/\s/.test(value) || !value.includes(".")) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return {
      href: url.href,
      label: `${url.host}${url.pathname}`.replace(/^www\./, "").replace(/\/$/, ""),
    };
  } catch {
    return null;
  }
};
