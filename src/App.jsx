import "./App.css";
import Home from "./pages/Home/Home";
import Navbar from "./pages/Navbar/Navbar";
import { Route, Routes, useNavigate } from "react-router-dom";
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails";
import IssueDetails from "./pages/IssueDetails/IssueDetails";
import Auth from "./pages/Auth/Auth";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser, logout } from "./Redux/Auth/Action";

function App() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth); // ✅ FIXED selector
  const navigate = useNavigate();

  // useEffect(() => {
  //   const jwt = localStorage.getItem("jwt");
  //   if (jwt) {
  //     dispatch(getUser());
  //   }
  // }, [dispatch]);

  useEffect(() => {
    if (auth.user) {
      navigate("/");
    }
  }, [auth.user, navigate]);

  // useEffect(() => {
  //   const jwt = localStorage.getItem("jwt");
  //   if (jwt && jwt !== "undefined" && jwt !== "null") {
  //     dispatch(getUser());
  //   } else {
  //     dispatch(logout());
  //   }
  // }, [dispatch]);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt && jwt !== "undefined" && jwt !== "null") {
      dispatch(getUser());
    } else {
      dispatch(logout());
    }
  }, [dispatch]);

  console.log(auth);

  if (auth.loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (!auth.jwt || !auth.user) {
    return <Auth />;
  }

  return (
    // <>
    //   {auth.jwt ? (
    //     <div className="min-h-screen bg-background text-foreground">
    //       <Navbar />
    //       <main className="w-full px-4 py-6 lg:px-8">
    //         <Routes>
    //           <Route path="/" element={<Home />} />
    //           <Route path="/project/:id" element={<ProjectDetails />} />
    //           <Route
    //             path="/project/:projectId/issue/:issueId"
    //             element={<IssueDetails />}
    //           />
    //         </Routes>
    //       </main>
    //     </div>
    //   ) : (
    //     <Auth />
    //   )}
    // </>
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="w-full px-4 py-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route
            path="/project/:projectId/issue/:issueId"
            element={<IssueDetails />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
