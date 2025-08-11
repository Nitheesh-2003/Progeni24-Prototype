import Home from "@pages/Home";
import Auth from "@pages/Auth";
import { Routes, Route, Navigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
import {
  Events,
  Tech,
  Contact,
  Navbar,
  StarsCanvas,
  College,
  RegisterPage2
} from "@components";
import { useState,useEffect } from "react";

function App() {
  // const user = useSelector((state) => state.authReducer.authData);
  // const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [logoShow,setLogoShow]=useState(true)
  
  // Bypass authentication: always show home and children

  useEffect(() => {
    if (logoShow) {
      const timer = setTimeout(() => {
        setLoading(false);
        setLogoShow(false); 
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [logoShow]); 

  if (loading) {
    return (
      <div className="w-full h-screen bg-primary flex items-center justify-center">
        <div className="text-center">
          <p className="text-secondary text-lg">
            🚧 This is a prototype website - Backend is not connected. Loading...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
        <div>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={<Navigate to="home" />}
            />
            <Route
              path="/home/*"
              element={<Home />}
            >
              <Route path="about" element={<College />} />
              <Route path="experience" element={<Events />} />
              <Route path="register" element={<Tech />} />
              <Route
                path="contact"
                element={
                  <div className="relative z-0">
                    <Contact />
                    <StarsCanvas />
                  </div>
                }
              />
            </Route>
            <Route
              path="/auth"
              element={<Navigate to="/home" />}
            />
            <Route
              path="/register2"
              element={<div className="relative bg-primary min-h-[100vh]"><RegisterPage2 /></div>}
            />
          </Routes>
        </div>
    </>
  );
}

export default App;
