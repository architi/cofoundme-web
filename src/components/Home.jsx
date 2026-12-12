import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import Landing from "./Landing";


const Home = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const [checking, setChecking] = useState(!user);

  useEffect(() => {
    if (user) return;

    let cancelled = false;
    axios
      .get(BASE_URL + "/profile", { withCredentials: true })
      .then((res) => {
        if (!cancelled) dispatch(addUser(res.data));
      })
      .catch(() => {
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => {
      cancelled = true;
    };
   
  }, []);

  if (user) return <Navigate to="/feed" replace />;
  if (checking) return <div className="min-h-screen bg-base-100" />;
  return <Landing />;
};

export default Home;
