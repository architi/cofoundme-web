import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search } from "lucide-react";

import { BASE_URL, CHAT_ENABLED } from "@/utils/constants";
import { addConnections } from "@/utils/connectionsSlice";
import { setCounts } from "@/utils/countsSlice";
import { timeAgo } from "@/utils/timeAgo";
import { fullNameOf } from "@/utils/people";

import { Input } from "@/components/ui/input";
import PageHeader from "./PageHeader";
import PersonPhoto from "./PersonPhoto";
import PersonProfile from "./PersonProfile";

const MAX_SKILLS = 3;

const card =
  "flex flex-col overflow-hidden rounded-[22px] border border-base-content/10 bg-base-200 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const btnBase =
  "inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-base-content px-4 text-sm font-bold transition-transform active:translate-y-px";

/* One connection */
const ConnectionCard = ({ person, onOpen }) => {
  const { age, skills = [], building, about, connectedAt } = person;

  const shownSkills = skills.slice(0, MAX_SKILLS);
  const hiddenCount = skills.length - shownSkills.length;
  const when = timeAgo(connectedAt);

  return (
    <article className={card}>
      <PersonPhoto
        user={person}
        className="aspect-[4/3] w-full"
        textClass="text-6xl"
      >
        {when && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-base-200 px-2.5 py-0.5 text-xs font-semibold text-base-content">
            Connected {when}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral/90 via-neutral/50 to-transparent px-3.5 pb-2.5 pt-10 text-neutral-content">
          <h2 className="truncate font-display text-xl font-extrabold leading-tight">
            {fullNameOf(person)}
            {age ? `, ${age}` : ""}
          </h2>
        </div>
      </PersonPhoto>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60">
            {building ? "Building" : "About"}
          </p>
          {building || about ? (
            <p className="mt-0.5 line-clamp-2 text-[15px] leading-snug">
              {building || about}
            </p>
          ) : (
            <p className="mt-0.5 text-[15px] italic text-base-content/60">
              No bio yet.
            </p>
          )}
        </div>

        {shownSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {shownSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-base-content/30 px-2.5 py-0.5 text-xs font-semibold"
              >
                {skill}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="rounded-full border border-base-content/30 px-2.5 py-0.5 text-xs font-medium text-base-content/70">
                +{hiddenCount} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-1">
          <button
            type="button"
            onClick={() => onOpen(person)}
            className={`${btnBase} hover:bg-base-300/60`}
          >
            View profile
          </button>
          {CHAT_ENABLED && (
            <Link
              to={`/chat/${person._id}`}
              className={`${btnBase} bg-primary text-primary-content shadow-[0_3px_0_#a85200]`}
            >
              Say hi
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

/* Placeholder while loading */
const CardSkeleton = () => (
  <div
    className="overflow-hidden rounded-[22px] border border-base-content/10 bg-base-200"
    aria-hidden="true"
  >
    <div className="aspect-[4/3] animate-pulse bg-base-content/10 motion-reduce:animate-none" />
    <div className="animate-pulse space-y-3 p-4 motion-reduce:animate-none">
      <div className="h-3 w-1/4 rounded bg-base-content/10" />
      <div className="h-4 w-11/12 rounded bg-base-content/10" />
      <div className="flex gap-2">
        <div className="h-6 w-14 rounded-full bg-base-content/10" />
        <div className="h-6 w-16 rounded-full bg-base-content/10" />
      </div>
      <div className="h-11 rounded-full bg-base-content/10" />
    </div>
  </div>
);

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const loadConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
      dispatch(setCounts({ connections: res.data.data.length }));
    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      setError("We couldn’t load your connections.");
    } finally {
      setLoading(false);
    }
  };

  const retry = () => {
    setLoading(true);
    setError("");
    loadConnections();
  };

  useEffect(() => {
    loadConnections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Search by name or skill
  const q = query.trim().toLowerCase();
  const visible = connections.filter((c) => {
    if (!q) return true;
    const hasSkill = (c.skills ?? []).some((s) => s.toLowerCase().includes(q));
    return fullNameOf(c).toLowerCase().includes(q) || hasSkill;
  });

  const count = connections.length;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-10 pt-8 sm:px-6">
      <PageHeader
        title="Connections"
        count={loading || error ? undefined : count}
      >
        {!loading && !error && count > 0 && (
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-base-content/50" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or skill"
              aria-label="Search connections"
              className="h-11 rounded-full border-base-content/25 bg-base-100 pl-10 text-[15px] text-base-content placeholder:text-base-content/50 focus-visible:border-primary focus-visible:ring-primary/30"
            />
          </div>
        )}
      </PageHeader>

      {loading && (
        <div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="status"
          aria-label="Loading connections"
        >
          {[0, 1, 2].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}

      {!loading && error && (
        <div
          className="mx-auto max-w-md rounded-3xl border border-base-content/10 bg-base-200 p-7 text-center"
          role="alert"
        >
          <h2 className="font-display text-xl font-extrabold">{error}</h2>
          <p className="mt-1.5 text-[15px] text-base-content/75">
            Check your internet and try again.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-5 inline-flex min-h-11 items-center rounded-full border border-base-content bg-primary px-6 text-sm font-bold text-primary-content shadow-[0_3px_0_#a85200]"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && count === 0 && (
        <div className="mx-auto max-w-md rounded-3xl border border-base-content/10 bg-base-200 p-8 text-center">
          <p className="font-hand text-4xl leading-none text-secondary">
            No connections yet.
          </p>
          <p className="mb-5 mt-3 text-[15px] text-base-content/75">
            Send a few requests. The ones that say yes will show up here.
          </p>
          <Link
            to="/feed"
            className="inline-flex min-h-11 items-center rounded-full border border-base-content bg-primary px-6 text-sm font-bold text-primary-content shadow-[0_3px_0_#a85200]"
          >
            Find your people
          </Link>
        </div>
      )}

      {!loading && !error && count > 0 && visible.length === 0 && (
        <p className="py-10 text-center text-base-content/70">
          No connections match “{query.trim()}”.
        </p>
      )}

      {!loading && !error && visible.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((person) => (
            <ConnectionCard
              key={person._id}
              person={person}
              onOpen={setSelected}
            />
          ))}
        </div>
      )}

      <PersonProfile
        user={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </div>
  );
};

export default Connections;
