import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Check, X } from "lucide-react";

import { BASE_URL } from "@/utils/constants";
import { addRequests, removeRequest } from "@/utils/requestSlice";
import { setCounts } from "@/utils/countsSlice";
import { timeAgo } from "@/utils/timeAgo";
import { fullNameOf } from "@/utils/people";

import PageHeader from "./PageHeader";
import PersonPhoto from "./PersonPhoto";
import PersonProfile from "./PersonProfile";

const MAX_SKILLS = 3;

const btn =
  "inline-flex min-h-11 min-w-[104px] flex-1 items-center justify-center gap-1.5 rounded-full border border-base-content px-4 text-sm font-bold transition-transform active:translate-y-px disabled:pointer-events-none disabled:opacity-50 sm:flex-none";

/* One incoming request */
const RequestRow = ({ request, row, onReview, onOpen }) => {
  const sender = request.fromUserId;
  const { age, skills = [], building, about } = sender;

  const shownSkills = skills.slice(0, MAX_SKILLS);
  const hiddenCount = skills.length - shownSkills.length;
  const busy = row.status === "working";
  const sent = timeAgo(request.createdAt);

  return (
    <article
      className={
        "flex flex-col gap-4 rounded-[22px] border border-base-content/10 bg-base-200 p-4 shadow-[inset_6px_0_0_0_var(--color-accent)] transition-all duration-300 motion-reduce:transition-none sm:flex-row sm:items-center sm:pl-6 " +
        (row.status === "rejected" ? "-translate-x-4 opacity-0" : "")
      }
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <PersonPhoto
          user={sender}
          className="size-16 shrink-0 rounded-full ring-2 ring-primary/60"
          textClass="text-xl"
        />

        <div className="min-w-0">
          <h2 className="truncate font-display text-lg font-extrabold leading-tight">
            {fullNameOf(sender)}
            {age ? `, ${age}` : ""}
          </h2>
          {sent && <p className="text-xs text-base-content/65">Sent {sent}</p>}
          <p className="mt-1 line-clamp-2 text-[15px] leading-snug">
            {building || about || (
              <span className="italic text-base-content/60">No bio yet.</span>
            )}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {shownSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-base-content/30 px-2.5 py-0.5 text-xs font-semibold"
              >
                {skill}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="text-xs font-medium text-base-content/70">
                +{hiddenCount} more
              </span>
            )}
            <button
              type="button"
              onClick={() => onOpen(request)}
              className="ml-1 min-h-8 text-xs font-bold underline decoration-primary decoration-2 underline-offset-4"
            >
              View profile
            </button>
          </div>
        </div>
      </div>

      {/* Actions, or the Merged! moment after accepting */}
      <div className="flex shrink-0 flex-col gap-2 sm:items-end">
        {row.status === "accepted" ? (
          <span className="rounded-full bg-primary px-6 py-2.5 text-center font-display text-sm font-extrabold text-primary-content">
            Merged!
          </span>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy || row.status === "rejected"}
              onClick={() => onReview("rejected", request._id)}
              className={`${btn} hover:bg-base-300/60`}
            >
              <X className="size-4" />
              Reject
            </button>
            <button
              type="button"
              disabled={busy || row.status === "rejected"}
              onClick={() => onReview("accepted", request._id)}
              className={`${btn} bg-primary text-primary-content shadow-[0_3px_0_#a85200]`}
            >
              <Check className="size-4" />
              Accept
            </button>
          </div>
        )}

        {row.error && <p className="text-xs text-error">{row.error}</p>}
      </div>
    </article>
  );
};

/* Placeholder while loading */
const RowSkeleton = () => (
  <div
    className="flex animate-pulse items-center gap-4 rounded-[22px] border border-base-content/10 bg-base-200 p-4 motion-reduce:animate-none"
    aria-hidden="true"
  >
    <div className="size-16 rounded-full bg-base-content/10" />
    <div className="flex-1 space-y-2.5">
      <div className="h-4 w-1/3 rounded bg-base-content/10" />
      <div className="h-3.5 w-3/4 rounded bg-base-content/10" />
    </div>
    <div className="hidden h-11 w-28 rounded-full bg-base-content/10 sm:block" />
  </div>
);

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rows, setRows] = useState({}); // per request: { status, error }
  const [selected, setSelected] = useState(null); // the request being viewed

  const loadRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/request/received", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      setError("We couldn’t load your requests.");
    } finally {
      setLoading(false);
    }
  };

  const retry = () => {
    setLoading(true);
    setError("");
    loadRequests();
  };

  useEffect(() => {
    loadRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Skip any request whose sender no longer exists
  const list = (requests ?? []).filter((r) => r.fromUserId);
  const count = list.length;

  // Keep the badge in the navigation in sync with this list
  useEffect(() => {
    if (!loading && !error) dispatch(setCounts({ requests: count }));
  }, [count, loading, error, dispatch]);

  const setRow = (id, patch) =>
    setRows((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));

  // status is "accepted" or "rejected"
  const review = async (status, requestId) => {
    setRow(requestId, { status: "working", error: "" });
    try {
      await axios.post(
        `${BASE_URL}/request/receive/${status}/${requestId}`,
        {},
        { withCredentials: true },
      );
      setRow(requestId, { status });
      // let "Merged!" be read / the row fade, then drop it from the list
      setTimeout(
        () => dispatch(removeRequest(requestId)),
        status === "accepted" ? 1000 : 300,
      );
    } catch (err) {
      const data = err.response?.data;
      const msg = typeof data === "string" ? data : data?.message;
      setRow(requestId, {
        status: "idle",
        error: msg || "Something went wrong.",
      });
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-8 sm:px-6">
      <PageHeader
        title="Requests"
        count={loading || error ? undefined : count}
      />

      {loading && (
        <div className="space-y-3" role="status" aria-label="Loading requests">
          {[0, 1].map((i) => (
            <RowSkeleton key={i} />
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
            That’s everyone for now. No pressure.
          </p>
          <p className="mb-5 mt-3 text-[15px] text-base-content/75">
            New requests will show up here.
          </p>
          <Link
            to="/feed"
            className="inline-flex min-h-11 items-center rounded-full border border-base-content bg-primary px-6 text-sm font-bold text-primary-content shadow-[0_3px_0_#a85200]"
          >
            Keep swiping
          </Link>
        </div>
      )}

      {!loading && !error && count > 0 && (
        <div className="space-y-3">
          {list.map((request) => (
            <RequestRow
              key={request._id}
              request={request}
              row={rows[request._id] ?? { status: "idle", error: "" }}
              onReview={review}
              onOpen={setSelected}
            />
          ))}
        </div>
      )}

      <PersonProfile
        user={selected?.fromUserId}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        footer={
          selected && (
            <>
              <button
                type="button"
                onClick={() => {
                  review("rejected", selected._id);
                  setSelected(null);
                }}
                className={`${btn} hover:bg-base-300/60`}
              >
                <X className="size-4" /> Reject
              </button>
              <button
                type="button"
                onClick={() => {
                  review("accepted", selected._id);
                  setSelected(null);
                }}
                className={`${btn} bg-primary text-primary-content shadow-[0_3px_0_#a85200]`}
              >
                <Check className="size-4" /> Accept
              </button>
            </>
          )
        }
      />
    </div>
  );
};

export default Requests;
