import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";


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

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks
  }, []);

  return (
    <div className="app-canvas flex min-h-screen flex-col">
      <NavBar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Body;
