import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Home from "./components/Home";
import Body from "./components/Body";
import Login from "./components/Login";
import Profile from "./components/Profile";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import Feed from "./components/Feed";
import Premium from "./components/Premium";
import ScrollToTop from "./components/ScrollToTop";
import {
  About,
  Contact,
  Terms,
  Privacy,
  Refund,
} from "./components/LegalPages";

function App() {
  return (
    <Provider store={appStore}>
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
          {/* "/" shows the landing page, or sends logged-in users to /feed */}
          <Route path="/" element={<Home />} />

          {/* Full-screen pages with their own layout (no navbar/footer) */}
          <Route path="/login" element={<Login />} />

          {/* Everything inside the app shell (navbar + footer) */}
          <Route element={<Body />}>
            <Route path="/feed" element={<Feed />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/connections" element={<Connections />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/refund-policy" element={<Refund />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
