import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./screens/Home";
import Contact from "./screens/Contact";
import AboutUs from "./screens/AboutUs";
import Cars from "./screens/Cars";
import Navbar from "./components/Navbar";
import CarBooking from "./components/Carbooking";
import LoginPage from "./components/Loginpage";
import SignUpPage from "./components/Sighuppage";
import { googleLogout, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import Addcar from "./components/Addcar";
import AutocompleteSearch from "./components/AutocompleteSearch";
import { CarProvider } from "./context/Cartypecontext";
import { CarTypesProvider } from "./context/CarTypesContext";
import { CarsFilterProvider } from "./context/Carfiltercontext";
import { AddCarProvider } from "./context/Addcarcontext";
import { CarFilterProvider1 } from "./context/CarFilterContext1";
import { LoadScript } from "@react-google-maps/api";
import config from "./config";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
interface Profile {
  name: string;
  email: string;
  picture: string;
}

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(() => {
    const savedProfile = localStorage.getItem("profile");
    return savedProfile ? JSON.parse(savedProfile) : null;
  });

  const [loginprofile, setLoginprofile] = useState(false);
  const navigate = useNavigate();

  const login = useGoogleLogin({
    onSuccess: (codeResponse: any) => setUser(codeResponse),
    onError: (error) => console.log("Login Failed:", error),
  });

  useEffect(() => {
    if (user) {
      axios
        .get(
          `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${user.access_token}`,
          {
            headers: {
              Authorization: `Bearer ${user.access_token}`,
              Accept: "application/json",
            },
          }
        )
        .then((res) => {
          setProfile(res.data);
          localStorage.setItem("profile", JSON.stringify(res.data)); // Save profile to localStorage
        })
        .catch((err) => console.log(err));
    }
  }, [user]);

  const logOut = () => {
    googleLogout();
    setProfile(null);
    setUser(null);
    localStorage.removeItem("profile"); // Clear profile from localStorage
    localStorage.removeItem("token"); // Clear profile from localStorage
    navigate("/login");
  };

  useEffect(() => {
    if (
      performance.navigation.type === 1 && // page reload
      ['/cars', '/details'].includes(location.pathname)
    ) {
      navigate('/');
    }
  }, []);

  return (
    <div>
      {profile || loginprofile ? (
        <div>
          <Navbar profile={profile} login={login} logOut={logOut} />
          <LoadScript
            googleMapsApiKey={config.googlePlacesApiKey}
            libraries={["places"]}
          >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light" // or "dark"
      />
            <CarTypesProvider>
              <CarFilterProvider1>
                <AddCarProvider>
                  <CarsFilterProvider>
                    <CarProvider>
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/cars" element={<Cars />} />
                        <Route path="/add-car" element={<Addcar />} />
                        <Route path="/test-page" element={<AutocompleteSearch />} />
                        <Route path="/carbooking" element={<CarBooking />} />
                        <Route path="/login" element={<Navigate to="/" />} />{" "}
                        {/* Redirect logged-in users */}
                        <Route path="/signup" element={<SignUpPage />} />
                        {/* Catch all unknown routes and redirect */}
                        <Route path="*" element={<Navigate to="/" />} />
                      </Routes>
                    </CarProvider>
                  </CarsFilterProvider>
                </AddCarProvider>
              </CarFilterProvider1>
            </CarTypesProvider>
          </LoadScript>
        </div>
      ) : (
        <Routes>
          <Route
            path="/login"
            element={
              <LoginPage
                login={login}
                loginprofile={loginprofile}
                setLoginprofile={setLoginprofile}
              />
            }
          />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<Navigate to="/login" />} />{" "}
          {/* Redirect to login if not authenticated */}
        </Routes>
      )}
    </div>
  );
}
