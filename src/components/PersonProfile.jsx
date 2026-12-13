import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PersonPhoto from "./PersonPhoto";
import { COMMITMENTS, STAGES, fullNameOf, labelFor } from "@/utils/people";

const Section = ({ label, children }) => (
  <div>
    <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
      {label}
    </p>
    <p className="mt-1 text-[15px] leading-relaxed">{children}</p>
  </div>
);

// A pop-up with someone's full profile. `footer` is for action buttons.
const PersonProfile = ({ user, open, onOpenChange, footer }) => {
  if (!user) return null;

  const { age, gender, about, building, stage, bring, need, commitment } = user;
  const { location, skills = [], githubUrl, linkedinUrl } = user;

  const meta = [age ? `${age} yrs` : null, gender, location]
    .filter(Boolean)
    .join(" · ");
  const chips = [
    labelFor(STAGES, stage),
    labelFor(COMMITMENTS, commitment),
  ].filter(Boolean);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88svh] gap-0 overflow-y-auto p-0 sm:max-w-md">
        <PersonPhoto
          user={user}
          className="aspect-[4/3] w-full"
          textClass="text-7xl"
        />

        <div className="space-y-4 p-5">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-extrabold leading-tight">
              {fullNameOf(user)}
            </DialogTitle>
            <DialogDescription className="capitalize">
              {meta || "No details yet"}
            </DialogDescription>
          </DialogHeader>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-content"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {building && <Section label="Building">{building}</Section>}
          {bring && <Section label="Brings">{bring}</Section>}
          {need && <Section label="Looking for">{need}</Section>}
          {about && <Section label="About">{about}</Section>}

          {skills.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
                Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-base-content/25 px-2.5 py-0.5 text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(githubUrl || linkedinUrl) && (
            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 underline decoration-primary decoration-2 underline-offset-4"
                >
                  GitHub <ExternalLink className="size-3.5" />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 underline decoration-primary decoration-2 underline-offset-4"
                >
                  LinkedIn <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
          )}

          {!building && !about && !bring && !need && skills.length === 0 && (
            <p className="text-sm italic text-base-content/60">
              This person hasn’t filled in their profile yet.
            </p>
          )}

          {footer && <div className="flex flex-wrap gap-2 pt-1">{footer}</div>}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PersonProfile;
