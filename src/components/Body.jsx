import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import NavBar from "./NavBar";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import { setCounts } from "../utils/countsSlice";

const PUBLIC_PATHS = [
  "/premium",
  "/about",
  "/contact",
  "/terms",
  "/privacy",
  "/refund-policy",
];

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const userData = useSelector((store) => store.user);

  const fetchUser = async () => {
    if (userData) return;
    try {
      const res = await axios.get(BASE_URL + "/profile", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (err) {
      const status = err.response?.status ?? err.status;

      if (status === 401 && !PUBLIC_PATHS.includes(pathname)) {
        navigate("/login");
      } else if (status !== 401) {
        console.error(err);
      }
    }
  };

  // Numbers for the navigation badges. Refreshed whenever the page changes.
  const userId = userData?._id;
  useEffect(() => {
    if (!userId) return;
    axios
      .get(BASE_URL + "/user/counts", { withCredentials: true })
      .then((res) => dispatch(setCounts(res.data)))
      .catch(() => {});
  }, [userId, pathname, dispatch]);

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={
        "app-canvas flex min-h-screen flex-col " +
        (userData ? "pb-[68px] md:pb-0" : "")
      }
    >
      <NavBar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <div className={userData ? "hidden md:block" : ""}>
        <Footer />
      </div>
      {userData && <BottomNav />}
    </div>
  );
};

export default Body;
