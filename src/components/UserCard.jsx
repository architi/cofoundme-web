import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Heart, X } from "lucide-react";
import PersonPhoto from "./PersonPhoto";
import { COMMITMENTS, STAGES, fullNameOf, labelFor } from "@/utils/people";

const MAX_SKILLS = 5;

const UserCard = ({
  user,
  onPass,
  onSend,
  showActions = true,
  compact = false,
}) => {
  if (!user) return null;

  const { _id, gender, age, about, building, stage, commitment, location } =
    user;
  const skills = user.skills ?? [];

  const maxSkills = compact ? 3 : MAX_SKILLS;
  const shownSkills = skills.slice(0, maxSkills);
  const hiddenCount = skills.length - shownSkills.length;

 
  const tags = [
    labelFor(STAGES, stage),
    labelFor(COMMITMENTS, commitment),
    !compact && location ? location : null,
  ].filter(Boolean);

  const intro = building || about;
  const meta = [gender, compact ? location : null].filter(Boolean).join(" · ");

  return (
    <Card
      className={`mx-auto w-full max-w-sm gap-0 overflow-hidden p-0 shadow-xl ${
        compact ? "h-full" : ""
      }`}
    >
      
      <PersonPhoto
        user={user}
        className={compact ? "min-h-0 flex-1" : "aspect-[4/5] w-full"}
        textClass="text-6xl"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral/85 via-neutral/30 to-transparent" />

        <div
          className={`absolute inset-x-0 bottom-0 text-neutral-content ${compact ? "p-4" : "p-5"}`}
        >
          <h2
            className={`font-display font-extrabold leading-tight ${compact ? "text-xl" : "text-2xl"}`}
          >
            {fullNameOf(user)}
            {age != null && `, ${age}`}
          </h2>

          {meta && (
            <p className="mt-0.5 text-sm capitalize text-neutral-content/80">
              {meta}
            </p>
          )}
        </div>
      </PersonPhoto>

      
      <CardContent
        className={
          compact
            ? "shrink-0 space-y-2.5 px-4 pb-0 pt-3.5"
            : "space-y-4 px-5 pb-0 pt-5"
        }
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {building ? "Building" : "About"}
          </p>
          {intro ? (
            <p
              className={`mt-1 leading-relaxed ${
                compact ? "line-clamp-2 text-sm" : "line-clamp-4 text-base"
              }`}
            >
              {intro}
            </p>
          ) : (
            <p
              className={`mt-1 italic text-muted-foreground ${
                compact ? "text-sm" : "text-base"
              }`}
            >
              No bio yet.
            </p>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-content"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {shownSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {shownSkills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="h-auto rounded-full px-2.5 py-0.5 text-xs font-semibold"
              >
                {skill}
              </Badge>
            ))}
            {hiddenCount > 0 && (
              <Badge
                variant="outline"
                className="h-auto rounded-full px-2.5 py-0.5 text-xs font-normal"
              >
                +{hiddenCount} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>

      
      {showActions && (
        <CardFooter
          className={`justify-center gap-3 ${
            compact ? "shrink-0 px-4 pb-4 pt-3.5" : "px-5 pb-6 pt-6"
          }`}
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => onPass?.(_id)}
            className="h-11 rounded-full border-base-content/40 px-5 text-sm"
          >
            <X className="size-5" />
            Pass
          </Button>

          <Button
            type="button"
            onClick={() => onSend?.(_id)}
            className="h-11 rounded-full px-5 text-sm font-bold shadow-[0_3px_0_#a85200]"
          >
            <Heart className="size-5 fill-current" />
            Send request
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default UserCard;
