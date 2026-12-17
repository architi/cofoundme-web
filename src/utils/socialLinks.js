// Same rules as the backend: only a person's profile link is accepted.

const GITHUB_USER = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
const LINKEDIN_HANDLE = /^[A-Za-z0-9_%-]{3,100}$/;

// github.com/<word> pages that are not people
const GITHUB_RESERVED = new Set([
  "features",
  "pricing",
  "login",
  "join",
  "about",
  "explore",
  "marketplace",
  "settings",
  "topics",
  "collections",
  "sponsors",
  "orgs",
  "enterprise",
  "security",
  "issues",
  "pulls",
  "notifications",
  "new",
  "search",
  "contact",
  "apps",
  "trending",
  "readme",
  "site",
  "customer-stories",
  "team",
]);

const toUrl = (value) => {
  if (typeof value !== "string") return null;
  let text = value.trim();
  if (!text || text.length > 200) return null;
  if (!/^https?:\/\//i.test(text)) text = "https://" + text;
  try {
    const url = new URL(text);
    return ["http:", "https:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
};

export const githubUsername = (value) => {
  const url = toUrl(value);
  if (!url) return null;
  const host = url.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length !== 1) return null;
  const name = parts[0];
  if (!GITHUB_USER.test(name) || GITHUB_RESERVED.has(name.toLowerCase())) {
    return null;
  }
  return name;
};

export const linkedinHandle = (value) => {
  const url = toUrl(value);
  if (!url) return null;
  const host = url.hostname.toLowerCase();
  if (!/^(?:(?:www|[a-z]{2,3})\.)?linkedin\.com$/.test(host)) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length !== 2 || parts[0].toLowerCase() !== "in") return null;
  return LINKEDIN_HANDLE.test(parts[1]) ? parts[1] : null;
};

export const canonicalGithub = (value) => {
  const name = githubUsername(value);
  return name ? `https://github.com/${name}` : null;
};

export const canonicalLinkedin = (value) => {
  const handle = linkedinHandle(value);
  return handle ? `https://www.linkedin.com/in/${handle}` : null;
};
