import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowLeft,
  User,
  Calendar,
  Check,
  Plus,
  Trash2,
  X,
  BedDouble,
  Sparkles,
} from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "react-lottie";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import successAnimation from "./success-animation.json";
import { LoadingState, EmptyState } from "../../Components/ui/index.js";
import { showError } from "../../utils/alerts.js";

const HotelDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingData, setBookingData] = useState({
    startDate: "",
    endDate: "",
    guests: [{ name: "", age: "", aadhar: "" }],
    specialRequests: "",
  });
  const [totalAmount, setTotalAmount] = useState(0);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [userDetails, setUserDetails] = useState({
    id: "",
    name: "",
    email: "",
    contact: "",
  });

  const defaultOptions = {
    loop: false,
    autoplay: true,
    animationData: successAnimation,
    rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    arrows: true,
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login", { state: { from: `/booking/hotel/${id}` } });
      return;
    }
    try {
      const decoded = jwtDecode(token);
      if (decoded.user) {
        setUserDetails({
          id: decoded.user._id,
          name: decoded.user.name,
          email: decoded.user.email,
          contact: decoded.user.contact,
        });
      }
    } catch (error) {
      console.error("Token decode error:", error);
    }
  }, [id, navigate]);

  useEffect(() => {
    const fetchHotelDetails = async () => {
      setIsLoading(true);
      try {
        const [hotelResponse, roomsResponse] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/api/hotel/${id}`),
          fetch(`${import.meta.env.VITE_API_URL}/api/hotel/room/${id}`),
        ]);
        if (!hotelResponse.ok) throw new Error("Failed to fetch hotel details");
        if (!roomsResponse.ok) throw new Error("Failed to fetch rooms");

        const hotelData = await hotelResponse.json();
        const roomsData = await roomsResponse.json();
        setHotel(hotelData.data);
        setRooms(roomsData.data || []);
      } catch (err) {
        showError("Unable to load hotel", err.message || "Please try again.").then(() =>
          navigate("/booking/hotel")
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchHotelDetails();
  }, [id, navigate]);

  useEffect(() => {
    if (selectedRoom && bookingData.startDate && bookingData.endDate) {
      const start = new Date(bookingData.startDate);
      const end = new Date(bookingData.endDate);
      const diffDays = Math.max(1, Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)));
      setTotalAmount(diffDays * selectedRoom.room_price_per_day);
    }
  }, [bookingData.startDate, bookingData.endDate, selectedRoom]);

  const getImageUrl = (imagePath) => {
    const cleanedPath = imagePath.replace(/^public[\\/]/, "");
    return `${import.meta.env.VITE_API_URL}/${cleanedPath.replace(/\\/g, "/")}`;
  };

  const handleBookingModalOpen = (room) => {
    setSelectedRoom(room);
    setShowBookingModal(true);
    setBookingStep(1);
    setBookingData({
      startDate: "",
      endDate: "",
      guests: [{ name: "", age: "", aadhar: "" }],
      specialRequests: "",
    });
    setBookingConfirmed(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGuestChange = (index, e) => {
    const { name, value } = e.target;
    const updatedGuests = [...bookingData.guests];
    updatedGuests[index][name] = value;
    setBookingData((prev) => ({ ...prev, guests: updatedGuests }));
  };

  const addGuest = () => {
    if (bookingData.guests.length < selectedRoom.max_occupancy) {
      setBookingData((prev) => ({
        ...prev,
        guests: [...prev.guests, { name: "", age: "", aadhar: "" }],
      }));
    }
  };

  const removeGuest = (index) => {
    if (bookingData.guests.length > 1) {
      setBookingData((prev) => ({
        ...prev,
        guests: prev.guests.filter((_, i) => i !== index),
      }));
    }
  };

  const validateStep1 = () => {
    if (!bookingData.startDate || !bookingData.endDate) {
      showError("Dates required", "Please select both check-in and check-out dates.");
      return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(bookingData.startDate) < today) {
      showError("Invalid date", "Check-in date cannot be in the past.");
      return false;
    }
    if (new Date(bookingData.endDate) <= new Date(bookingData.startDate)) {
      showError("Invalid range", "Check-out date must be after check-in date.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    for (const guest of bookingData.guests) {
      if (!guest.name || !guest.age || !guest.aadhar) {
        showError("Incomplete details", "Please fill in all guest fields.");
        return false;
      }
      if (isNaN(guest.age) || guest.age < 1 || guest.age > 120) {
        showError("Invalid age", "Please enter a valid age between 1 and 120.");
        return false;
      }
      if (guest.aadhar.length !== 12 || isNaN(guest.aadhar)) {
        showError("Invalid Aadhar", "Please enter a valid 12-digit Aadhar number.");
        return false;
      }
    }
    if (bookingData.guests.length > selectedRoom.max_occupancy) {
      showError("Occupancy exceeded", `Maximum occupancy is ${selectedRoom.max_occupancy}.`);
      return false;
    }
    return true;
  };

  const checkAvailability = async () => {
    if (!validateStep1()) return;
    setIsCheckingAvailability(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/booking/rooms/check-availability`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            roomId: selectedRoom._id,
            startDate: bookingData.startDate,
            endDate: bookingData.endDate,
          }),
        }
      );
      if (!response.ok) throw new Error("Failed to check availability");
      const data = await response.json();
      if (data.isAvailable) {
        setBookingStep(2);
      } else {
        showError("Room Unavailable", "Please try different check-in or check-out dates.");
      }
    } catch {
      showError("Error", "Failed to check availability. Please try again.");
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const initializeRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    if (!validateStep2()) return;
    try {
      setPaymentLoading(true);
      const bookingResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          hotel: hotel._id,
          room: selectedRoom._id,
          bookingStartDate: bookingData.startDate,
          bookingEndDate: bookingData.endDate,
          personDetails: bookingData.guests,
          specialRequests: bookingData.specialRequests,
          totalAmount,
        }),
      });
      if (!bookingResponse.ok) throw new Error("Booking creation failed");

      const razorpayLoaded = await initializeRazorpay();
      if (!razorpayLoaded) throw new Error("Razorpay SDK failed to load");

      const orderResponse = await axios.post(
        `${import.meta.env.VITE_API_URL}/create-order`,
        { amount: totalAmount }
      );
      if (!orderResponse.data.success) throw new Error("Order creation failed");

      const options = {
        key: "rzp_test_ChC1v5xGnKuucU",
        amount: orderResponse.data.order.amount,
        currency: "INR",
        order_id: orderResponse.data.order.id,
        name: "TripNest",
        description: `Booking for ${hotel.name} - ${selectedRoom.room_type}`,
        prefill: userDetails,
        theme: { color: "#e11d48" },
        handler: async (response) => {
          try {
            const verificationResponse = await axios.post(
              `${import.meta.env.VITE_API_URL}/verify-payment`,
              response
            );
            if (verificationResponse.data.success) {
              setBookingConfirmed(true);
              setBookingStep(3);
            } else {
              throw new Error("Payment verification failed");
            }
          } catch {
            showError("Verification failed", "Payment verification failed. Please contact support.");
          }
        },
        modal: { ondismiss: () => setPaymentLoading(false) },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      showError("Payment failed", err.message || "Please try again.");
    } finally {
      setPaymentLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="tn-page flex items-center justify-center">
        <LoadingState label="Loading hotel details..." />
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="tn-page py-20 px-4">
        <div className="max-w-lg mx-auto">
          <EmptyState
            icon={BedDouble}
            title="Hotel not found"
            description="This property may no longer be listed."
            action={
              <button onClick={() => navigate("/booking/hotel")} className="tn-btn-primary">
                Back to Hotels
              </button>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="tn-page py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="tn-btn-ghost mb-5 text-sm px-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to search results</span>
        </button>

        {/* Hero Gallery Card */}
        <div className="tn-card overflow-hidden mb-8">
          <div className="h-72 sm:h-[420px] relative bg-slate-200 dark:bg-slate-800">
            {hotel.hotelImages?.length > 0 ? (
              <Slider {...sliderSettings} className="h-full">
                {hotel.hotelImages.map((image, index) => (
                  <div key={index} className="h-72 sm:h-[420px]">
                    <img
                      src={getImageUrl(image)}
                      alt={`${hotel.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </Slider>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <BedDouble className="w-14 h-14 mb-2" />
                <span className="text-sm">No photos available</span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {hotel.name}
                </h1>
                {hotel.averageRating && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-200 dark:border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    {Number(hotel.averageRating).toFixed(1)}
                  </span>
                )}
              </div>
              <p className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span>
                  {hotel.address?.area}, {hotel.address?.district}, {hotel.address?.pincode}
                </span>
              </p>
              <p className="mt-3 text-lg font-extrabold text-rose-600 dark:text-rose-400">
                ₹{hotel.minPrice || "N/A"} – ₹{hotel.maxPrice || "N/A"}{" "}
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/ night</span>
              </p>
            </div>

            <button
              onClick={() => rooms.length > 0 && handleBookingModalOpen(rooms[0])}
              disabled={rooms.length === 0}
              className="tn-btn-primary px-7 py-3 shrink-0"
            >
              Book a Room
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 w-fit mb-6">
          {[
            { id: "overview", label: "Overview" },
            { id: "rooms", label: `Rooms (${rooms.length})` },
            { id: "amenities", label: "Amenities" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Panel */}
        <div className="tn-card p-6 sm:p-8">
          {activeTab === "overview" && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                About {hotel.name}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {hotel.description || "Experience warm hospitality and comfortable accommodations at this TripNest verified stay."}
              </p>
            </div>
          )}

          {activeTab === "rooms" && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
                Available Rooms
              </h2>
              {rooms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {rooms.map((room) => (
                    <div
                      key={room._id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5 flex flex-col"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {room.room_type}
                        </h3>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                          Up to {room.max_occupancy}
                        </span>
                      </div>
                      <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400 mb-3">
                        ₹{room.room_price_per_day}{" "}
                        <span className="text-xs font-normal text-slate-500">/ night</span>
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1">
                        {room.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {(room.facilities || []).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => handleBookingModalOpen(room)}
                        className="tn-btn-primary w-full text-sm"
                      >
                        Book This Room
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 dark:text-slate-400">No rooms available for this hotel.</p>
              )}
            </div>
          )}

          {activeTab === "amenities" && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
                Property Amenities
              </h2>
              {hotel.facilities?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {hotel.facilities.map((amenity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                    >
                      <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {amenity}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 dark:text-slate-400">No amenities listed for this hotel.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && selectedRoom && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto tn-card flex flex-col"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {bookingStep === 1 && "Select Dates"}
                    {bookingStep === 2 && "Guest Details"}
                    {bookingStep === 3 && (bookingConfirmed ? "Booking Confirmed" : "Review & Pay")}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Step {bookingStep} of 3 • {selectedRoom.room_type}
                  </p>
                </div>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {bookingStep === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="tn-label">Check-in Date</label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            name="startDate"
                            value={bookingData.startDate}
                            onChange={handleInputChange}
                            min={new Date().toISOString().split("T")[0]}
                            className="tn-input pl-10"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="tn-label">Check-out Date</label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="date"
                            name="endDate"
                            value={bookingData.endDate}
                            onChange={handleInputChange}
                            min={bookingData.startDate || new Date().toISOString().split("T")[0]}
                            className="tn-input pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {selectedRoom.room_type}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Max Occupancy: {selectedRoom.max_occupancy} guests
                      </p>
                      <p className="text-base font-extrabold text-rose-600 dark:text-rose-400 pt-1">
                        ₹{selectedRoom.room_price_per_day} / night
                        {totalAmount > 0 && (
                          <span className="text-xs font-medium text-slate-500 ml-2">
                            (Est. total: ₹{totalAmount})
                          </span>
                        )}
                      </p>
                    </div>
                  </>
                )}

                {bookingStep === 2 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        Guest Information
                      </h4>
                      {bookingData.guests.length < selectedRoom.max_occupancy && (
                        <button
                          type="button"
                          onClick={addGuest}
                          className="tn-btn-secondary text-xs py-1.5 px-3"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Guest
                        </button>
                      )}
                    </div>

                    {bookingData.guests.map((guest, index) => (
                      <div
                        key={index}
                        className="rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Guest {index + 1}
                          </span>
                          {index > 0 && (
                            <button
                              type="button"
                              onClick={() => removeGuest(index)}
                              className="text-rose-600 hover:text-rose-700 text-xs font-medium flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="tn-label">Full Name</label>
                            <div className="relative">
                              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                name="name"
                                value={guest.name}
                                onChange={(e) => handleGuestChange(index, e)}
                                className="tn-input pl-9 py-2 text-sm"
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <label className="tn-label">Age</label>
                            <input
                              type="number"
                              name="age"
                              min="1"
                              max="120"
                              value={guest.age}
                              onChange={(e) => handleGuestChange(index, e)}
                              className="tn-input py-2 text-sm"
                              required
                            />
                          </div>
                          <div>
                            <label className="tn-label">Aadhar (12 digits)</label>
                            <input
                              type="text"
                              name="aadhar"
                              maxLength="12"
                              value={guest.aadhar}
                              onChange={(e) => handleGuestChange(index, e)}
                              className="tn-input py-2 text-sm"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    <div>
                      <label className="tn-label">Special Requests (Optional)</label>
                      <textarea
                        name="specialRequests"
                        value={bookingData.specialRequests}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Early check-in, extra pillow, etc."
                        className="tn-input resize-none"
                      />
                    </div>
                  </div>
                )}

                {bookingStep === 3 && bookingConfirmed && (
                  <div className="text-center py-6 space-y-4">
                    <Lottie options={defaultOptions} height={140} width={140} />
                    <h4 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      Booking Confirmed!
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                      Your stay at <span className="font-semibold">{hotel.name}</span> is confirmed. Details have been sent to your email.
                    </p>
                    <div className="max-w-sm mx-auto rounded-xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm space-y-1.5 text-left">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Room</span>
                        <span className="font-semibold">{selectedRoom.room_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Dates</span>
                        <span className="font-semibold">
                          {new Date(bookingData.startDate).toLocaleDateString()} –{" "}
                          {new Date(bookingData.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-700 font-bold text-rose-600 dark:text-rose-400">
                        <span>Total Paid</span>
                        <span>₹{totalAmount}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 flex items-center justify-between gap-3 px-6 py-4 bg-white dark:bg-[#111827] border-t border-slate-200 dark:border-slate-800">
                {bookingStep > 1 && bookingStep < 3 && (
                  <button
                    type="button"
                    onClick={() => setBookingStep((s) => s - 1)}
                    className="tn-btn-secondary text-sm"
                  >
                    Back
                  </button>
                )}

                {bookingStep === 1 && (
                  <button
                    type="button"
                    onClick={checkAvailability}
                    disabled={isCheckingAvailability}
                    className="tn-btn-primary ml-auto text-sm"
                  >
                    {isCheckingAvailability ? "Checking..." : "Check Availability"}
                  </button>
                )}

                {bookingStep === 2 && (
                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={paymentLoading}
                    className="tn-btn-primary ml-auto text-sm"
                  >
                    <Check className="w-4 h-4" />
                    <span>{paymentLoading ? "Processing..." : `Pay ₹${totalAmount}`}</span>
                  </button>
                )}

                {bookingConfirmed && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowBookingModal(false);
                      navigate("/userdashboard");
                    }}
                    className="tn-btn-primary ml-auto text-sm"
                  >
                    View My Trips
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HotelDetailsPage;
