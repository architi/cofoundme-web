import PersonPhoto from "./PersonPhoto";
import { COMMITMENTS, STAGES, fullNameOf, labelFor } from "@/utils/people";

const MAX_SKILLS = 5;

// One quick fact: a small label above, the value below.
// Long values (like "Looking for") wrap onto two lines instead of being cut off.
const Stat = ({ label, value }) => (
  <div className="min-w-0 flex-1 px-3 text-center first:pl-0 last:pr-0">
    <p className="text-xs text-base-content/60">{label}</p>
    <p
      title={typeof value === "string" ? value : undefined}
      className="mt-0.5 line-clamp-2 break-words text-[15px] font-bold leading-tight"
    >
      {value}
    </p>
  </div>
);

// Profile card: photo, name and position on top, what they build, skills,
// three quick facts, then Pass / Send request. The card is only as tall as
// its content, so there are no empty gaps.
const UserCard = ({
  user,
  onPass,
  onSend,
  showActions = true,
  compact = false,
}) => {
  if (!user) return null;

  const { _id, gender, age, about, building, stage, commitment } = user;
  const { profession, location, bring, need } = user;
  const skills = user.skills ?? [];

  const maxSkills = compact ? 3 : MAX_SKILLS;
  const shownSkills = skills.slice(0, maxSkills);
  const hiddenCount = skills.length - shownSkills.length;

  // "Software Engineer • Delhi"
  const subtitle =
    [profession, location].filter(Boolean).join(" • ") ||
    bring ||
    gender ||
    "Builder";
  const intro = building || about;

  return (
    <article
      className={`mx-auto flex w-full max-w-md flex-col rounded-[28px] border border-base-content/10 bg-base-100 p-5 text-base-content shadow-xl ${
        compact ? "h-full" : ""
      }`}
    >
      {/* Photo, name, position */}
      <div className="flex items-center gap-3">
        <PersonPhoto
          user={user}
          className="size-14 shrink-0 rounded-xl"
          textClass="text-xl"
        />
        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-extrabold leading-tight">
            {fullNameOf(user)}
            {age != null && age !== "" ? `, ${age}` : ""}
          </h2>
          <p className="truncate text-sm capitalize text-base-content/65">
            {subtitle}
          </p>
        </div>
      </div>

      {/* What they build */}
      {intro ? (
        <p
          className={`mt-4 leading-relaxed ${
            compact ? "line-clamp-3 text-[15px]" : "line-clamp-5 text-base"
          }`}
        >
          {intro}
        </p>
      ) : (
        <p className="mt-4 italic text-base-content/60">No bio yet.</p>
      )}

      {shownSkills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {shownSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-base-200 px-2.5 py-0.5 text-xs font-semibold"
            >
              {skill}
            </span>
          ))}
          {hiddenCount > 0 && (
            <span className="rounded-full border border-base-content/25 px-2.5 py-0.5 text-xs font-medium text-base-content/70">
              +{hiddenCount} more
            </span>
          )}
        </div>
      )}

      {/* Quick facts */}
      <div className="mt-4 flex divide-x divide-base-content/15">
        <Stat label="Stage" value={labelFor(STAGES, stage) ?? "—"} />
        <Stat label="Time" value={labelFor(COMMITMENTS, commitment) ?? "—"} />
        <Stat label="Looking for" value={need || "—"} />
      </div>

      {/* Actions */}
      {showActions && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onPass?.(_id)}
            className="h-12 rounded-xl bg-base-200 text-[15px] font-bold transition-colors hover:bg-base-300 active:translate-y-px"
          >
            Pass
          </button>
          <button
            type="button"
            onClick={() => onSend?.(_id)}
            className="h-12 rounded-xl bg-primary text-[15px] font-bold text-primary-content shadow-[0_3px_0_#a85200] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none motion-reduce:transition-none"
          >
            Send request
          </button>
        </div>
      )}
    </article>
  );
};

export default UserCard;
