import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";

const plans = {
  monthly: { platinum: 899, diamond: 999 },
  annually: { platinum: 699, diamond: 799 },
};

const platinumFeatures = [
  "Direct messaging with potential co-founders",
  "100 connection requests per day",
  "Blue tick verification",
  "Validity of 90 days for your profile",
];

const diamondFeatures = [
  "Direct messaging with potential co-founders",
  "Unlimited connection requests",
  "Blue tick verification",
  "Profile highlighted in search results",
  "Validity of 180 days for your profile",
];

const Feature = ({ children }) => (
  <li className="flex items-start gap-3 text-[15px] leading-snug">
    <Check size={16} strokeWidth={2.5} className="mt-[3px] shrink-0" />
    <span>{children}</span>
  </li>
);


const planButton =
  "mt-[22px] h-11 w-full cursor-pointer rounded-full border border-base-content bg-primary font-display text-[15px] font-semibold text-primary-content shadow-[0_3px_0_#a85200] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none motion-reduce:transition-none";

// Cards turn yellow with a hard shadow on hover
const card =
  "relative flex-1 rounded-[22px] border border-base-content bg-base-100 transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[6px_6px_0_#b88200] focus-within:-translate-x-0.5 focus-within:-translate-y-0.5 focus-within:bg-accent focus-within:shadow-[6px_6px_0_#b88200] motion-reduce:transition-none md:min-w-0 md:flex-[1_1_0]";

const Premium = () => {
  const [billing, setBilling] = useState("monthly");
  const price = plans[billing];
  const user = useSelector((store) => store.user);
  const navigate = useNavigate();

  // Logged-out visitors go to sign up first. Add the Razorpay checkout for
  // logged-in users where the TODO is.
  const choosePlan = (plan) => {
    if (!user) return navigate("/login?mode=signup");
    // TODO: start the Razorpay checkout for `plan` ("platinum" or "diamond")
  };

  const toggle = (value, label) => (
    <button
      type="button"
      onClick={() => setBilling(value)}
      aria-pressed={billing === value}
      className={
        "cursor-pointer rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors " +
        (billing === value
          ? "bg-base-100 text-secondary"
          : "bg-transparent text-base-100")
      }
    >
      {label}
    </button>
  );

  return (
    <div className="flex-1 bg-base-200 px-4 pb-20 pt-12 font-serif text-base-content">
      <div className="mx-auto max-w-[900px]">
        {/* Heading + toggle */}
        <div className="flex flex-col items-center gap-5 text-center md:flex-row md:justify-center md:gap-6">
          <h2 className="font-display shrink-0 whitespace-nowrap text-[15px] font-semibold uppercase leading-none tracking-widest text-base-content/70 md:text-[17px]">
            (coming soon)
          </h2>
          <h1 className="font-display text-[34px] font-extrabold uppercase leading-none tracking-tight md:text-[40px]">
            Choose a plan that’s right for you
          </h1>

          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex shrink-0 rounded-full bg-secondary p-1"
          >
            {toggle("monthly", "Monthly")}
            {toggle("annually", "Annually")}
          </div>
        </div>

        {/* Cards: stacked on mobile, side by side on desktop */}
        <div className="mt-14 flex flex-col items-stretch gap-7 md:flex-row md:items-start md:gap-[22px]">
          {/* Platinum */}
          <div className={card + " px-3 pb-3 pt-8"}>
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-md border border-base-content bg-secondary px-2.5 py-0.5 font-display text-xs font-bold uppercase text-accent">
              Free trial
            </span>

            <div className="px-5 pb-5 text-center">
              <h2 className="text-xl font-normal">Platinum</h2>
              <p className="mt-3.5 font-display text-[40px] font-extrabold uppercase leading-none tracking-tight text-secondary">
                ₹0 to start
              </p>
              <p className="mt-5 text-base">For individuals and small teams</p>
              <button
                type="button"
                className={planButton}
                onClick={() => choosePlan("platinum")}
              >
                Start free trial
              </button>
              <p className="mt-3 text-xs">
                7 days free, then ₹{price.platinum}/mo
              </p>
            </div>

            <div className="rounded-[10px] border border-base-content bg-base-100 p-5">
              <ul className="flex flex-col gap-3.5">
                {platinumFeatures.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
            </div>
          </div>

          {/* Diamond */}
          <div className={card}>
            <div className="px-7 pb-[22px] pt-8 text-center">
              <h2 className="text-xl font-normal">Diamond</h2>
              <p className="mt-3.5 font-display text-[40px] font-extrabold uppercase leading-none tracking-tight text-secondary">
                ₹{price.diamond}/mo
              </p>
              <p className="mt-5 text-base">For founders and startups</p>
              <button
                type="button"
                className={planButton}
                onClick={() => choosePlan("diamond")}
              >
                Sign up
              </button>
              <p className="mt-3 text-xs">No commitment, cancel anytime.</p>
            </div>

            <div className="border-t border-base-content px-7 pb-[26px] pt-[22px]">
              <h3 className="mb-4 font-display text-[15px] font-semibold">
                Everything in Platinum, plus:
              </h3>
              <ul className="flex flex-col gap-3.5">
                {diamondFeatures.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
