import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { showError } from "./utils/alerts.js";
import "./index.css";

import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/Main/About.jsx";
import Contact from "./Pages/Main/Contact.jsx";

// Auth Pages
import Login from "./Pages/Main/Login.jsx";
import Register from "./Pages/Main/Register.jsx";
import OtpPage from "./Pages/Main/Otp.jsx";
import FLightOtpPage from "./Pages/Flight/Otp.jsx";
import AirlineOwnerRegistration from "./Pages/Flight/AirLineRegistartion.jsx";
import FlightOwnerLogin from "./Pages/Flight/Owner/FlightOwnerLogin.jsx";
import HotelOwnerRegister from "./Pages/Hotel/Owner/HotelOwnerRegister.jsx";
import HotelOwnerVerify from "./Pages/Hotel/Owner/HotelOwnerVerify.jsx";
import HotelOwnerLogin from "./Pages/Hotel/Owner/HotelOwnerLogin.jsx";
import RiderSignup from "./Pages/Cab/Rider/RiderSignup.jsx";
import Riderlogin from "./Pages/Cab/Rider/Riderlogin.jsx";
import ForgotPassword from "./Pages/Cab/ForgetPassword.jsx";
import OtpVerified from "./Pages/Cab/Rider/RiderOtpVerified.jsx";
import Complateverify from "./Pages/Cab/Rider/complaterideotpverify.jsx";

// Flight Pages
import FlightSearch from "./Pages/Flight/FlightSearch.jsx";
import FlightDetails from "./Pages/Flight/FlightDetails.jsx";
import FlightReviewPage from "./Pages/Flight/FlightReview.jsx";
import FlightAdminPanel from "./Pages/Flight/Owner/Dashboard/FlightAdminPanel.jsx";
import FlightDashboard from "./Pages/Flight/Owner/Dashboard/FlightDashboard.jsx";
import FlightBooking from "./Pages/Flight/Owner/Dashboard/Flightbooking.jsx";
import FlightRegister from "./Pages/Flight/Owner/Dashboard/FlightRegister.jsx";

// Hotel Pages
import HotelSearch from "./Pages/Hotel/HotelSearch.jsx";
import HotelDetails from "./Pages/Hotel/HotelDetails.jsx";
import HotelReviewPage from "./Pages/Hotel/HotelReviews.jsx";
import RateStay from "./Pages/Hotel/RateStay.jsx";
import RatingThankYou from "./Pages/Hotel/RatingThankYou.jsx";
import HotelAdd from "./Pages/Hotel/Owner/Dashboard/HotelAdd.jsx";
import RoomAdd from "./Pages/Hotel/Owner/Dashboard/RoomAdd.jsx";
import HotelAdminPanel from "./Pages/Hotel/Owner/Dashboard/AdminPanel.jsx";
import HotelDashboard from "./Pages/Hotel/Owner/Dashboard/HotelDashboard.jsx";
import RoomDashboard from "./Pages/Hotel/Owner/Dashboard/RoomDashboard.jsx";
import HotelBookingManagement from "./Pages/Hotel/Owner/Dashboard/HotelBooking.jsx";
import HotelRatingManagement from "./Pages/Hotel/Owner/Dashboard/HotelRatings.jsx";

// Cab & User Pages
import CabDetails from "./Pages/Cab/CabDetails.jsx";
import CabReviewPage from "./Pages/Cab/CabReview.jsx";
import BookingSuccess from "./Pages/Cab/BookingSuccess.jsx";
import AddingCab from "./Pages/Cab/AddingCab.jsx";
import UserDashboard from "./Pages/Cab/UserDashboard.jsx";
import RiderDashboard from "./Pages/Cab/Rider/RiderDashbord.jsx";
import ConfirmBooking from "./Pages/Cab/ConfrimBooking.jsx";
import RiderProfile from "./Pages/Cab/Rider/RiderProfile.jsx";

// Super Admin
import SuperLayout from "./Pages/Super/SuperLayout.jsx";
import FlightAdmin from "./Pages/Super/FlightAdmin.jsx";
import SuperHotelAdmin from "./Pages/Super/SuperHotelAdmin.jsx";

const AUTH_PATHS = [
  "/login",
  "/register",
  "/otp/",
  "/flight/otp/",
  "/verify/",
  "/forgetpassword",
  "/otprider/",
  "/complaterider/",
  "/booking/ridersignup",
  "/booking/riderlogin",
];

function App() {
  const [isHotelOwner, setIsHotelOwner] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = () => {
      const token = Cookies.get("token") || localStorage.getItem("token");
      if (token) {
        try {
          const decoded = jwtDecode(token);
          setIsHotelOwner(Boolean(decoded.hotel_owner));
          setIsAdmin(decoded.user?.type === "admin");
        } catch (error) {
          console.error("Invalid token:", error);
          setIsHotelOwner(false);
          setIsAdmin(false);
        }
      } else {
        setIsHotelOwner(false);
        setIsAdmin(false);
      }
      setAuthChecked(true);
    };

    checkAuth();
  }, [location.pathname]);

  const HotelOwnerRoute = ({ children }) => {
    useEffect(() => {
      if (authChecked && !isHotelOwner) {
        showError("Access Denied", "Only hotel owners can access this dashboard.");
        navigate("/login/hotel");
      }
    }, [authChecked, isHotelOwner]);

    if (!authChecked) return null;
    return isHotelOwner ? children || <Outlet /> : null;
  };

  const AdminRoute = ({ children }) => {
    useEffect(() => {
      if (authChecked && !isAdmin) {
        showError("Access Denied", "Only administrators can access this dashboard.");
        navigate("/");
      }
    }, [authChecked, isAdmin]);

    if (!authChecked) return null;
    return isAdmin ? children || <Outlet /> : null;
  };

  const isDashboardRoute =
    location.pathname.startsWith("/hotelowner") ||
    location.pathname.startsWith("/airline-owner") ||
    location.pathname.startsWith("/super/dashboard");

  const isAuthRoute = AUTH_PATHS.some((prefix) =>
    location.pathname.startsWith(prefix)
  );

  const hideChrome = isDashboardRoute || isAuthRoute;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {!hideChrome && <Navbar />}

      <div className="flex-1 flex flex-col">
        <Routes>
          {/* Core */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Unified Auth Flows */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/otp/:email" element={<OtpPage />} />
          <Route path="/flight/otp/:email" element={<FLightOtpPage />} />
          <Route path="/register/hotel/owner" element={<HotelOwnerRegister />} />
          <Route path="/login/hotel" element={<HotelOwnerLogin />} />
          <Route path="/verify/:email" element={<HotelOwnerVerify />} />
          <Route path="/register/airline" element={<AirlineOwnerRegistration />} />
          <Route path="/login/airline" element={<FlightOwnerLogin />} />
          <Route path="/booking/ridersignup" element={<RiderSignup />} />
          <Route path="/booking/riderlogin" element={<Riderlogin />} />
          <Route path="/forgetpassword" element={<ForgotPassword />} />
          <Route path="/otprider/:email" element={<OtpVerified />} />
          <Route path="/complaterider/:email/:id" element={<Complateverify />} />

          {/* Flight */}
          <Route path="/booking/flight" element={<FlightSearch />} />
          <Route path="/booking/flightdetails" element={<FlightDetails />} />
          <Route path="/booking/flightreview" element={<FlightReviewPage />} />
          <Route path="/add-flight" element={<FlightRegister />} />
          <Route path="/airline-owner/dashboard" element={<FlightAdminPanel />}>
            <Route index element={<Navigate to="flights" replace />} />
            <Route path="flights" element={<FlightDashboard />} />
            <Route path="booked" element={<FlightBooking />} />
          </Route>

          {/* Hotel */}
          <Route path="/booking/hotel" element={<HotelSearch />} />
          <Route path="/booking/hotel/:id" element={<HotelDetails />} />
          <Route path="/booking/hotelreview" element={<HotelReviewPage />} />
          <Route path="/rate/:bookingId" element={<RateStay />} />
          <Route path="/rating-thank-you" element={<RatingThankYou />} />
          <Route path="/addhotel" element={<HotelAdd />} />
          <Route path="/addroom" element={<RoomAdd />} />
          <Route
            path="/hotelowner/dashboard"
            element={
              <HotelOwnerRoute>
                <HotelAdminPanel />
              </HotelOwnerRoute>
            }
          >
            <Route index element={<Navigate to="hotel" replace />} />
            <Route
              path="hotel"
              element={
                <HotelOwnerRoute>
                  <HotelDashboard />
                </HotelOwnerRoute>
              }
            />
            <Route
              path="room"
              element={
                <HotelOwnerRoute>
                  <RoomDashboard />
                </HotelOwnerRoute>
              }
            />
            <Route
              path="bookings"
              element={
                <HotelOwnerRoute>
                  <HotelBookingManagement />
                </HotelOwnerRoute>
              }
            />
            <Route
              path="ratings"
              element={
                <HotelOwnerRoute>
                  <HotelRatingManagement />
                </HotelOwnerRoute>
              }
            />
          </Route>

          {/* Cab & User */}
          <Route path="/booking/cab" element={<CabDetails />} />
          <Route path="/booking/cabreview" element={<CabReviewPage />} />
          <Route path="/booking/addingcab" element={<AddingCab />} />
          <Route path="/userdashboard" element={<UserDashboard />} />
          <Route path="/booking/riderdashboard" element={<RiderDashboard />} />
          <Route path="/booking/confirmbooking/:id" element={<ConfirmBooking />} />
          <Route path="/riderprofile" element={<RiderProfile />} />
          <Route path="/bookingsuccess/:id" element={<BookingSuccess />} />

          {/* Super Admin */}
          <Route
            path="/super/dashboard"
            element={
              <AdminRoute>
                <SuperLayout />
              </AdminRoute>
            }
          >
            <Route index element={<Navigate to="hotel" replace />} />
            <Route path="flight" element={<FlightAdmin />} />
            <Route path="hotel" element={<SuperHotelAdmin />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {!hideChrome && <Footer />}
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
