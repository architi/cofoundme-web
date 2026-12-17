import logo from "../assets/logo.png";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
// import { useState } from "react";
import { Link } from "react-router-dom";
import sample_photo from "../assets/sample_photo.jpg";
import Footer from "./Footer";

const Logo = () => (
  <Link
    to="/"
    className="flex items-center gap-2 font-display text-2xl font-extrabold lowercase leading-none tracking-tight sm:text-[26px]"
  >
    <img src={logo} alt="" className="h-10 w-10 rounded-full object-cover" />
    <span>
      cofoundme<span className="text-primary">.</span>
    </span>
  </Link>
);

const ROUTES = {
  login: "/login",
  signup: "/login?mode=signup",
  premium: "/premium",
  contact: "/contact",
  about: "/about",
  privacy: "/privacy",
  terms: "/terms",
  refunds: "/refund-policy",
};

const FOUNDER_NOTE =
  "Breaking traditions, no need to attend another anxious networking event. Just find your co-founder here anytime, anywhere, just one swipe away.";

const STEPS = [
  {
    n: 1,
    t: "Show who you are",
    d: "Add what you’re building, what you bring and what you need.",
  },
  {
    n: 2,
    t: "Meet your match",
    d: "Browse builders and see who fits what you’re missing.",
  },
  {
    n: 3,
    t: "Start talking",
    d: "Send a request. If they say yes, you’re connected.",
  },
];

const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-current px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]";
const lift =
  "transition-transform hover:-translate-y-0.5 motion-reduce:transition-none";

const Arrow = ({ color = "#1f2240" }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke={color}
      strokeWidth="2.4"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Landing = () => {
  const [open, setOpen] = useState(false);
  // Close the mobile menu on Escape key press, and prevent scrolling while open

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="min-h-screen overflow-x-clip bg-base-100 font-sans text-[17px] leading-relaxed text-base-content">
      <div className="mx-auto max-w-[1120px] px-6">
        {/* Navbar */}
        <nav
          className="relative flex items-center gap-3 py-[18px] md:gap-7"
          aria-label="Main"
        >
          <div className="mr-auto">
            <Logo />
          </div>
          <Link
            className="hidden rounded-full bg-secondary px-3.5 py-[7px] text-[15px] font-medium text-secondary-content md:inline-block"
            to="/"
          >
            Home
          </Link>
          <a className="hidden text-[15px] font-medium md:inline" href="#how">
            How it works
          </a>
          <Link
            className="hidden text-[15px] font-medium md:inline"
            to={ROUTES.premium}
          >
            Pricing
          </Link>
          <Link
            className="hidden text-[15px] font-medium md:inline"
            to={ROUTES.contact}
          >
            Contact
          </Link>
          <Link
            className="hidden rounded-full bg-neutral px-[18px] py-2.5 text-sm font-semibold text-neutral-content md:inline-block"
            to={ROUTES.login}
          >
            Log in
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-[42px] shrink-0 place-items-center rounded-xl bg-neutral md:hidden"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <path
                d="M1 1h18M1 7h18M1 13h18"
                stroke="#f6f0df"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {open && (
            <div
              className="fixed inset-0 z-50 md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <button
                type="button"
                aria-label="Close menu"
                className="absolute inset-0 bg-neutral/45"
                onClick={() => setOpen(false)}
              />
              <div className="absolute right-0 top-0 flex h-full w-[78%] max-w-[320px] flex-col bg-base-100 p-5 shadow-2xl duration-200 animate-in slide-in-from-right">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-extrabold lowercase tracking-tight">
                    cofoundme<span className="text-primary">.</span>
                  </span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="grid size-10 place-items-center rounded-xl hover:bg-base-200"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <nav className="mt-6 flex flex-col" aria-label="Menu">
                  <a
                    href="#how"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3.5 text-lg font-medium hover:bg-base-200"
                  >
                    How it works
                  </a>
                  <Link
                    to={ROUTES.premium}
                    className="rounded-xl px-3 py-3.5 text-lg font-medium hover:bg-base-200"
                  >
                    Pricing
                  </Link>
                  <Link
                    to={ROUTES.contact}
                    className="rounded-xl px-3 py-3.5 text-lg font-medium hover:bg-base-200"
                  >
                    Contact
                  </Link>
                </nav>
                <div className="mt-auto flex flex-col gap-3 pt-6">
                  <Link
                    to={ROUTES.login}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-base-content/40 font-semibold"
                  >
                    Log in
                  </Link>
                  <Link
                    to={ROUTES.signup}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary font-semibold text-primary-content shadow-[0_3px_0_#a85200]"
                  >
                    Join free
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* {open && (
            <div className="absolute inset-x-0 top-[70px] z-20 flex flex-col gap-1 rounded-2xl bg-white p-3 shadow-lg md:hidden">
              {[
                ["#how", "How it works", true],
                [ROUTES.premium, "Pricing"],
                [ROUTES.contact, "Contact"],
                [ROUTES.login, "Log in"],
              ].map(([to, label, anchor]) =>
                anchor ? (
                  <a
                    key={label}
                    href={to}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3.5 py-3 font-medium"
                  >
                    {label}
                  </a>
                ) : (
                  <Link
                    key={label}
                    to={to}
                    className="rounded-xl px-3.5 py-3 font-medium"
                  >
                    {label}
                  </Link>
                ),
              )}
            </div>
          )} */}
        </nav>

        {/* Hero */}
        <section className="grid items-center gap-12 pb-14 pt-9 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-base-content/15 bg-white py-1.5 pl-2 pr-3.5 text-[13px] font-semibold">
              <i className="grid size-5 place-items-center rounded-full bg-accent">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"
                    fill="#1f2240"
                  />
                </svg>
              </i>
              Co-founder matching, made for builders
            </span>
            <h1 className="font-display text-[clamp(46px,7.4vw,84px)] font-extrabold leading-[1.02] tracking-tight">
              Stop building{" "}
              <span className="-mx-1.5 bg-[linear-gradient(transparent_62%,var(--color-primary)_62%,var(--color-primary)_90%,transparent_90%)] px-1.5">
                alone.
              </span>
            </h1>
            <p className="mb-7 mt-[22px] max-w-[470px] text-lg opacity-85">
              CoFoundMe puts you in front of people who care about the same kind
              of idea. Browse builders, send a request, and say hi.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={ROUTES.signup}
                className={`inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-[15px] font-semibold text-primary-content shadow-[0_4px_0_#a85200] ${lift}`}
              >
                Join free <Arrow />
              </Link>
              <a
                href="#how"
                className={`inline-flex items-center rounded-full border-[1.5px] border-base-content px-6 py-3.5 text-[15px] font-semibold ${lift}`}
              >
                See how it works
              </a>
            </div>
            <div className="mt-[34px] flex flex-wrap gap-[26px] border-t-[1.5px] border-dashed border-base-content/20 pt-[22px]">
              {[
                [
                  "Free to join",
                  "no card needed",
                  <path
                    key="a"
                    d="M5 12.5l4.5 4.5L19 7.5"
                    stroke="#1f2240"
                    strokeWidth="2.4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />,
                ],
                [
                  "Built in Delhi",
                  "for builders in India",
                  <g key="b">
                    <path
                      d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"
                      stroke="#1f2240"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle cx="12" cy="9.5" r="2.4" fill="#1f2240" />
                  </g>,
                ],
                [
                  "No résumés",
                  "just what you build",
                  <path
                    key="c"
                    d="M7 3h7l4 4v14H7zM9 12h6M9 16h6"
                    stroke="#1f2240"
                    strokeWidth="2"
                    fill="none"
                    strokeLinejoin="round"
                  />,
                ],
              ].map(([b, s, icon]) => (
                <div
                  key={b}
                  className="flex items-center gap-2.5 text-sm leading-tight"
                >
                  <span className="grid size-[38px] flex-none place-items-center rounded-xl bg-base-200">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      {icon}
                    </svg>
                  </span>
                  <span>
                    <b className="block text-[15px]">{b}</b>
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero art */}
          <div
            aria-hidden="true"
            className="relative grid min-h-[430px] place-items-center overflow-hidden rounded-[32px] bg-accent pb-10 pt-24 shadow-[0_12px_32px_rgba(31,34,64,0.12)] sm:aspect-[1/0.98] sm:min-h-0 sm:pb-0 sm:pt-0"
          >
            <div className="absolute -inset-x-[10%] -bottom-[18%] h-[46%] rounded-t-[50%] bg-base-200" />

            <div className="absolute left-4 top-4 z-10 font-hand text-xl leading-none sm:left-[6%] sm:top-[6%] sm:text-[26px]">
              swipe · match · build
              <svg
                className="ml-[26px] mt-0.5 hidden sm:block"
                width="70"
                height="40"
                viewBox="0 0 70 40"
              >
                <path
                  d="M4 4C20 6 36 14 52 30M52 30l-12-2M52 30l-3-12"
                  stroke="#1f2240"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="absolute bottom-4 right-3 z-10 grid size-[76px] rotate-[10deg] place-items-center rounded-full bg-primary text-center font-display text-xs font-extrabold leading-[1.05] shadow-lg sm:bottom-auto sm:right-[6%] sm:top-[7%] sm:size-[104px] sm:text-base">
              free to
              <br />
              join
            </div>

            <div className="absolute h-[70%] w-[46%] translate-x-[22%] translate-y-[10%] rotate-6 rounded-[22px] bg-secondary sm:h-[78%] sm:w-1/2 sm:translate-x-[18%] sm:translate-y-[4%]" />

            <div className="relative w-[64%] -rotate-3 overflow-hidden rounded-[22px] bg-white shadow-[0_18px_40px_rgba(31,34,64,0.25)] sm:w-[56%]">
              <div className="relative aspect-[1/0.9] overflow-hidden bg-secondary">
                <img
                  src={sample_photo}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-base-200 px-2 py-0.5 font-sans text-[11px] font-semibold text-base-content">
                  Sample profile
                </span>
              </div>
              <div className="px-4 pb-4 pt-3.5">
                <div className="font-display text-[19px] font-extrabold">
                  Anaya, 27
                </div>
                <p className="mb-2.5 mt-0.5 text-[13px] leading-snug opacity-70">
                  Building a design-to-code tool. Needs a backend co-founder.
                </p>
                <span className="mr-1 rounded-full bg-base-200 px-2.5 py-0.5 text-xs font-semibold">
                  React
                </span>
                <span className="rounded-full bg-base-200 px-2.5 py-0.5 text-xs font-semibold">
                  Figma
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* How it works */}
      <section
        id="how"
        className="bg-secondary py-16 text-center text-secondary-content md:py-24"
      >
        <div className="mx-auto max-w-[1120px] px-6">
          <span className={pill}>How it works</span>
          <h2 className="mb-3 mt-4 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-[1.02] tracking-tight">
            Three steps. <span className="text-accent">Zero cold DMs.</span>
          </h2>
          <p className="mx-auto mb-11 max-w-[520px] text-lg opacity-80">
            No résumés, no networking events. Just you, your idea, and people
            who get it.
          </p>
          <div className="grid gap-5 text-left md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className={`rounded-3xl bg-base-200 p-7 text-base-content shadow-[0_12px_28px_rgba(0,0,0,0.2)] ${lift}`}
              >
                <div className="mb-[18px] grid size-11 place-items-center rounded-[14px] bg-accent font-display text-[22px] font-extrabold">
                  {s.n}
                </div>
                <h3 className="mb-2 font-display text-2xl font-extrabold leading-tight tracking-tight">
                  {s.t}
                </h3>
                <p className="text-base opacity-80">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder note (hidden while FOUNDER_NOTE is empty) */}
      {FOUNDER_NOTE && (
        <section className="py-16 md:py-24">
          <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 md:grid-cols-2">
            <div>
              <span className={pill}>Why we built this</span>
              <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight">
                Good ideas shouldn’t <span className="text-primary">die</span>{" "}
                alone.
              </h2>
            </div>
            <div className="rounded-3xl bg-white p-[30px] font-hand text-[26px] leading-[1.3] text-secondary shadow-[0_12px_32px_rgba(31,34,64,0.12)]">
              {FOUNDER_NOTE}
            </div>
          </div>
        </section>
      )}

      {/* Closing call to action */}
      <section className={FOUNDER_NOTE ? "" : "pt-16 md:pt-24"}>
        <div className="mx-6 mb-16 rounded-[40px] bg-accent px-6 py-[72px] text-center md:mb-24">
          <h2 className="mx-auto mb-3 max-w-[700px] font-display text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.02] tracking-tight">
            Your co-founder is out there. Go find them.
          </h2>
          <p className="mx-auto mb-7 font-hand text-[26px] leading-none sm:text-[30px]">
            start with a pull request. end up co-founders.
          </p>
          <Link
            to={ROUTES.signup}
            className={`inline-flex items-center gap-2 rounded-full bg-neutral px-6 py-3.5 text-[15px] font-semibold text-neutral-content shadow-[0_4px_0_#000] ${lift}`}
          >
            Join free <Arrow color="#f6f0df" />
          </Link>
        </div>
      </section>

      <Footer />
      {/* Footer
      <footer className="pb-9 pt-4">
        <div className="mx-auto max-w-[1120px] px-6">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-3 max-w-[260px] text-[15px] opacity-75">
                Find the person who builds with you.
              </p>
            </div>
            {[
              [
                "Product",
                [
                  ["Pricing", ROUTES.premium],
                  ["Join free", ROUTES.signup],
                ],
              ],
              [
                "Company",
                [
                  ["Contact", ROUTES.contact],
                  ["About", ROUTES.about],
                ],
              ],
              [
                "Legal",
                [
                  ["Privacy", ROUTES.privacy],
                  ["Terms", ROUTES.terms],
                  ["Refunds", ROUTES.refunds],
                ],
              ],
            ].map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.1em] opacity-60">
                  {title}
                </h4>
                {links.map(([label, to]) => (
                  <Link key={label} to={to} className="mb-2 block text-[15px]">
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-10 border-t border-base-content/15 pt-5 text-[13px] opacity-65">
            © CoFoundMe. Made in India.
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default Landing;
