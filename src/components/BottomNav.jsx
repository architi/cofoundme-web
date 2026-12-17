import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Layers, Inbox, User, Users } from "lucide-react";

const items = [
  { to: "/feed", label: "Feed", Icon: Layers },
  { to: "/connections", label: "Connections", Icon: Users },
  { to: "/requests", label: "Requests", Icon: Inbox },
  { to: "/profile", label: "Profile", Icon: User },
];

// The main pages at the bottom of the screen on phones
const BottomNav = () => {
  const pending = useSelector((state) => state.counts.requests);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-base-content/15 bg-base-100/95 px-1.5 pb-[max(6px,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md md:hidden"
    >
      {items.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            "relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold " +
            (isActive ? "text-secondary" : "text-base-content/70")
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute top-0 h-1 w-7 rounded-full bg-accent" />
              )}
              <Icon className="size-[22px]" aria-hidden="true" />
              {label}
              {to === "/requests" && pending > 0 && (
                <span className="absolute left-1/2 top-0.5 ml-2.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-content">
                  {pending}
                </span>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
