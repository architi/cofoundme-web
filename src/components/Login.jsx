import logo from "../assets/logo.png";
import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const devs = [
  {
    id: "ar",
    initials: "AR",
    name: "Arjun, 29",
    role: "Backend engineer · Delhi",
    bio: "Rust and Postgres nerd. Weekend hackathon regular.",
    stack: ["Rust", "Postgres", "Docker"],
    color: "#b81817",
    shared: ["hackathons"],
  },
  {
    id: "sk",
    initials: "SK",
    name: "Sara, 31",
    role: "ML engineer · Pune",
    bio: "Shipping small AI tools. Looking for a UI-minded partner.",
    stack: ["Python", "PyTorch", "FastAPI"],
    color: "#607829",
    shared: ["AI side projects"],
  },
  {
    id: "pr",
    initials: "PR",
    name: "Priya, 22",
    role: "Frontend engineer · Bengaluru",
    bio: "Building a vercel inspired project.",
    stack: ["React", "TypeScript", "Figma"],
    color: "#293379",
    shared: ["React", "open source"],
  },
];

// Classes that fly the top card off the screen
const exitStyles = {
  none: "",
  left: "-translate-x-[140%] -rotate-[14deg] opacity-0",
  right: "translate-x-[140%] rotate-[14deg] opacity-0",
};

// One developer card. "position" decides where it sits in the stack.
const DevCard = ({ dev, position }) => (
  <div
    className={
      "absolute inset-0 rounded-3xl border border-base-content/10 bg-base-200 p-5 text-left text-base-content shadow-xl transition-all duration-300 " +
      position
    }
  >
    <div className="flex items-center gap-3">
      <div
        className="grid size-12 place-items-center rounded-2xl font-display text-lg font-extrabold text-white"
        style={{ background: dev.color }}
      >
        {dev.initials}
      </div>
      <div>
        <div className="font-display text-xl font-extrabold leading-tight">
          {dev.name}
        </div>
        <div className="text-[13px] opacity-60">{dev.role}</div>
      </div>
    </div>

    <p className="mb-2.5 mt-3 text-[15px]">{dev.bio}</p>

    <div className="flex flex-wrap gap-1.5">
      {dev.stack.map((tech) => (
        <span
          key={tech}
          className="rounded-full bg-accent/30 px-2.5 py-1 text-xs font-semibold"
        >
          {tech}
        </span>
      ))}
    </div>

    <div className="absolute inset-x-5 bottom-3.5 border-t border-dashed border-base-content/20 pt-2 text-[13px] opacity-70">
      You both like <b>{dev.shared.join(" and ")}</b>
    </div>
  </div>
);

const SwipeDeck = () => {
  const [index, setIndex] = useState(0); // which developer is on top
  const [exit, setExit] = useState("none"); // "none" | "left" | "right"

  const top = devs[index];
  const middle = devs[(index + 1) % devs.length];
  const back = devs[(index + 2) % devs.length];

  const swipe = (direction) => {
    if (exit !== "none") return; // ignore clicks while a card is flying away
    setExit(direction);
    const wait = direction === "right" ? 950 : 350;
    setTimeout(() => {
      setIndex((index + 1) % devs.length);
      setExit("none");
    }, wait);
  };

  return (
    <div>
      <div className="relative isolate mx-auto h-[230px] w-full max-w-[330px] md:mx-0">
        <DevCard
          key={back.id + index}
          dev={back}
          position="z-0 scale-90 translate-y-7 opacity-50"
        />
        <DevCard
          key={middle.id + index}
          dev={middle}
          position="z-10 scale-95 translate-y-3.5 opacity-80"
        />
        <DevCard
          key={top.id + index}
          dev={top}
          position={"z-20 " + exitStyles[exit]}
        />

        <div
          className={
            "pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-accent px-6 py-3 font-display text-[22px] font-extrabold text-accent-content transition-all duration-300 " +
            (exit === "right" ? "scale-100 opacity-100" : "scale-75 opacity-0")
          }
        >
          Merged!
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-3 md:justify-start">
        <button
          type="button"
          onClick={() => swipe("left")}
          className="btn h-[46px] rounded-full border-base-content/20 bg-transparent px-6"
        >
          Pass
        </button>
        <button
          type="button"
          onClick={() => swipe("right")}
          className="btn btn-primary h-[46px] rounded-full px-6 shadow-[0_3px_0_#a85200]"
        >
          Send request!
        </button>
      </div>
    </div>
  );
};

const inputStyle =
  "input validator h-11 w-full border-base-content/20 bg-base-100 focus:border-primary focus:outline-primary/40";

// The backend may send a plain string, an object with a message, or nothing.
const getErrorMessage = (err) => {
  const data = err.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  if (data && typeof data.message === "string") return data.message;
  if (data && typeof data.error === "string") return data.error;
  return "Something went wrong!";
};

const Login = () => {
  const [params] = useSearchParams();
  const [isLogin, setIsLogin] = useState(params.get("mode") !== "signup"); // /login?mode=signup opens signup
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  // Already logged in? Go to the app.
  if (user) return <Navigate to="/feed" replace />;

  const switchMode = () => {
    setIsLogin((prev) => !prev);
    setError("");
    setSuccess("");
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { emailId, password },
        { withCredentials: true },
      );
      dispatch(addUser(res.data));
      return navigate("/feed");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleSignup = async () => {
    try {
      // Signup does not log the user in, so we send them to the login form.
      await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true },
      );
      setIsLogin(true);
      setPassword("");
      setSuccess("Profile created! Log in to start swiping.");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setSuccess("");
    setLoading(true);
    if (isLogin) await handleLogin();
    else await handleSignup();
    setLoading(false);
  };

  return (
    // h-dvh + overflow-hidden: the page is exactly one screen tall.
    <div className="flex h-dvh flex-col overflow-hidden bg-base-100 text-base-content">
      <header className="flex shrink-0 items-center px-6 py-4 md:px-10">
        <Link
            to="/"
            className="flex items-center gap-2 font-display text-2xl font-extrabold lowercase leading-none tracking-tight sm:text-[26px]"
          >
            <img src={logo} alt="" className="h-10 w-10 rounded-full object-cover" />
            <span>
              cofoundme<span className="text-primary">.</span>
            </span>
        </Link>
      </header>

      {/* Only scrolls as a safety net (tiny screens, keyboard open) */}
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto grid min-h-full max-w-5xl items-center gap-8 px-6 pb-6 md:grid-cols-2 md:gap-14 content-center">
          {/* Left: the pitch */}
          <section className="text-left">
            <h1 className="mb-3 max-w-[12em] text-balance font-display text-3xl font-extrabold leading-[1.04] tracking-tight md:text-4xl lg:text-[44px]">
              Start with a pull request. End up{" "}
              <span className="whitespace-nowrap">co-founders.</span>
            </h1>
            <p
              className="hide-short mx-auto mb-6 hidden max-
            w-md text-lg opacity-75 md:mx-0 md:block"
            >
              Match with developers by stack, side project and what you want to
              build next.
            </p>
            <div className="hide-short hidden md:block">
              <SwipeDeck />
              <p className="mt-3 font-hand text-xl text-secondary">
                (these are sample profiles not to be taken seriously)
              </p>
            </div>
          </section>

          {/* Right: login / signup card */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md justify-self-center rounded-3xl border border-base-content/10 bg-base-200 p-6 shadow-lg md:justify-self-start"
          >
            <h2 className="mb-4 font-display text-3xl font-extrabold leading-tight tracking-tight">
              {isLogin ? "Welcome back" : "Create your profile"}
            </h2>

            {!isLogin && (
              <div className="grid grid-cols-2 gap-3">
                <fieldset className="fieldset">
                  <label className="label font-semibold text-base-content">
                    First name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={inputStyle}
                    autoComplete="given-name"
                    required
                  />
                  <p className="validator-hint hidden">Enter your first name</p>
                </fieldset>
                <fieldset className="fieldset">
                  <label className="label font-semibold text-base-content">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={inputStyle}
                    autoComplete="family-name"
                    required
                  />
                  <p className="validator-hint hidden">Enter your last name</p>
                </fieldset>
              </div>
            )}

            <fieldset className="fieldset">
              <label className="label font-semibold text-base-content">
                Email
              </label>
              <input
                type="email"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
                className={inputStyle}
                autoComplete="email"
                required
              />
              <p className="validator-hint hidden">Enter a valid email</p>
            </fieldset>

            <fieldset className="fieldset">
              <label className="label font-semibold text-base-content">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyle}
                autoComplete={isLogin ? "current-password" : "new-password"}
                required
              />
              <p className="validator-hint hidden">
                {isLogin ? "Enter your password" : "Choose a password"}
              </p>
            </fieldset>

            {success && (
              <p
                role="status"
                className="mt-3 text-sm font-semibold text-success"
              >
                {success}
              </p>
            )}
            {error && (
              <p role="alert" className="mt-3 text-sm text-error">
                {error}
              </p>
            )}

            <button
              className="btn btn-primary mt-5 h-12 w-full rounded-full font-display text-[17px] font-extrabold shadow-[0_3px_0_#a85200]"
              type="submit"
              disabled={loading}
            >
              {loading && (
                <span className="loading loading-spinner loading-sm" />
              )}
              {isLogin ? "Log in" : "Create profile"}
            </button>

            <p className="mt-4 text-center text-sm opacity-75">
              {isLogin ? "New here? " : "Already have an account? "}
              <button
                type="button"
                onClick={switchMode}
                className="link cursor-pointer font-bold decoration-primary underline-offset-4"
              >
                {isLogin ? "Create your profile" : "Log in"}
              </button>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;
