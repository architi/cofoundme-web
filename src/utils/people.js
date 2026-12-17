export const STAGES = [
  { value: "idea", label: "Idea" },
  { value: "prototype", label: "Prototype" },
  { value: "launched", label: "Launched" },
  { value: "revenue", label: "Making revenue" },
];

export const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "others", label: "Others" },
];

export const COMMITMENTS = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "weekends", label: "Weekends" },
];

export const labelFor = (list, value) =>
  list.find((option) => option.value === value)?.label;

export const fullNameOf = (user = {}) =>
  `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();

export const initialsOf = (user = {}) =>
  `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() ||
  "?";

// Picks one of the theme colours from the name, so each person keeps the same one
const TONES = [
  "bg-secondary text-secondary-content",
  "bg-error text-error-content",
  "bg-success text-success-content",
  "bg-neutral text-neutral-content",
];

export const toneFor = (user = {}) => {
  const sum = [...fullNameOf(user)].reduce((a, c) => a + c.charCodeAt(0), 0);
  return TONES[sum % TONES.length];
};
