import { useSelector, useDispatch } from "react-redux";
import defaultAvatar from "../assets/default-avatar.png";
import { Link, useNavigate } from "react-router-dom";
import { removeUser } from "@/utils/userSlice";
import axios from "axios";
import { BASE_URL } from "@/utils/constants";
import logo from "../assets/logo.png";

const NavBar = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });

      // clear the redux store and go back to the landing page
      dispatch(removeUser());

      return navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/85 backdrop-blur-md">
      <div className="navbar mx-auto max-w-6xl px-6">
        <div className="flex-1">
          <Link
            to={user ? "/feed" : "/"}
            className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight"
          >
            <img
              src={logo}
              alt="CoFoundMe logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span>
              cofoundme<span className="text-primary">.</span>
            </span>
          </Link>
        </div>

        {/* Logged out (for example on the policy pages) */}
        {!user && (
          <div className="flex items-center gap-2">
            <Link to="/login" className="btn btn-ghost btn-sm rounded-full">
              Log in
            </Link>
            <Link
              to="/login?mode=signup"
              className="btn btn-primary btn-sm rounded-full shadow-[0_3px_0_#a85200]"
            >
              Join free
            </Link>
          </div>
        )}

        {user && (
          <div className="flex items-center gap-3">
            <p className="hidden whitespace-nowrap font-hand text-2xl leading-none text-base-content/80 sm:block">
              Welcome, <span className="text-secondary">{user.firstName}</span>
            </p>

            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                  <img
                    alt="Your profile"
                    src={user.photoUrl || defaultAvatar}
                    onError={(e) => {
                      e.target.onerror = null; // stops an infinite loop if the fallback fails too
                      e.target.src = defaultAvatar;
                    }}
                    className="object-cover"
                  />
                </div>
              </div>

              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content z-20 mt-3 w-52 rounded-box border border-base-content/10 bg-base-100 p-2 shadow-xl"
              >
                <li>
                  <Link to="/feed">Feed</Link>
                </li>
                <li>
                  <Link to="/profile" className="justify-between">
                    Profile
                    <span className="badge badge-accent badge-sm">New</span>
                  </Link>
                </li>
                <li>
                  <Link to="/connections">Merged</Link>
                </li>
                <li>
                  <Link to="/requests">Merge Requests</Link>
                </li>
                <li>
                  <Link to="/premium">Premium</Link>
                </li>
                <li>
                  <a onClick={handleLogout}>Logout</a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
