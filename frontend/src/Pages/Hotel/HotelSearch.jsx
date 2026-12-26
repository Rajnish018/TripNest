import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, MapPin, Star, SlidersHorizontal, RotateCcw, BedDouble } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { PageHeader, EmptyState, LoadingState } from "../../Components/ui/index.js";
import { showError, showConfirm } from "../../utils/alerts.js";

const HotelSearchPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    name: location.state?.query || "",
    area: "",
    district: "",
    pincode: "",
  });
  const [hotels, setHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState({});
  const [showFilters, setShowFilters] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      showConfirm({
        title: "Sign in required",
        text: "Please sign in to search and book hotels on TripNest.",
        confirmButtonText: "Sign In",
        cancelButtonText: "Back to Home",
        icon: "warning",
      }).then((confirmed) => {
        if (confirmed) {
          navigate("/login", { state: { from: window.location.pathname } });
        } else {
          navigate("/");
        }
      });
    }
  }, [navigate]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    pauseOnHover: true,
    fade: true,
    arrows: false,
  };

  const executeSearch = async (activeFilters) => {
    const { name, area, district, pincode } = activeFilters;
    if (!name && !area && !district && !pincode) {
      showError("Add a search filter", "Enter at least a hotel name, area, district, or pincode.");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const params = new URLSearchParams();
      if (name) params.append("name", name);
      if (area) params.append("area", area);
      if (district) params.append("district", district);
      if (pincode) params.append("pincode", pincode);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/hotel/search?${params.toString()}`
      );
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.message || "Failed to fetch hotels");
      }

      const data = await response.json();
      setHotels(data.data || []);

      const loadingStates = {};
      (data.data || []).forEach((hotel) => {
        hotel.hotelImages?.forEach((_, index) => {
          loadingStates[`${hotel._id}-${index}`] = true;
        });
      });
      setImageLoading(loadingStates);
    } catch (err) {
      showError("Search failed", err.message || "Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    executeSearch(filters);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const getImageUrl = (imagePath) => {
    const cleanedPath = imagePath.replace(/^public[\\/]/, "");
    return `${import.meta.env.VITE_API_URL}/${cleanedPath.replace(/\\/g, "/")}`;
  };

  const resetFilters = () => {
    setFilters({ name: "", area: "", district: "", pincode: "" });
  };

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <PageHeader
          badge="TripNest Stays"
          title="Discover your perfect stay"
          subtitle="Explore luxury hotels, boutique retreats, and verified rooms tailored to your trip."
          action={
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="tn-btn-secondary text-sm py-2.5"
            >
              <SlidersHorizontal className="w-4 h-4 text-rose-500" />
              <span>{showFilters ? "Hide Filters" : "Show Filters"}</span>
            </button>
          }
        />

        {/* Search Card */}
        <div className="tn-card p-5 sm:p-6 mb-10">
          <form onSubmit={handleSearch} className="space-y-4">
            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { key: "name", label: "Hotel Name", placeholder: "e.g., Grand Plaza" },
                  { key: "area", label: "Area / Locality", placeholder: "e.g., Bandra" },
                  { key: "district", label: "City / District", placeholder: "e.g., Mumbai" },
                  { key: "pincode", label: "Pincode", placeholder: "e.g., 400050" },
                ].map((field) => (
                  <div key={field.key}>
                    <label htmlFor={`hotel-${field.key}`} className="tn-label">
                      {field.label}
                    </label>
                    <input
                      id={`hotel-${field.key}`}
                      type="text"
                      name={field.key}
                      autoComplete="off"
                      value={filters[field.key]}
                      onChange={handleInputChange}
                      placeholder={field.placeholder}
                      className="tn-input"
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="tn-btn-ghost text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="tn-btn-primary text-sm px-6"
              >
                <Search className="w-4 h-4" />
                <span>{isLoading ? "Searching..." : "Search Hotels"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {isLoading ? (
          <LoadingState label="Finding the best stays for you..." />
        ) : hotels.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {hotels.length} {hotels.length === 1 ? "Stay" : "Stays"} Found
              </h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Sorted by <span className="font-semibold text-rose-600 dark:text-rose-400">Best Match</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <div
                  key={hotel._id}
                  onClick={() => navigate(`/booking/hotel/${hotel._id}`)}
                  className="tn-card overflow-hidden cursor-pointer group hover:-translate-y-1 hover:border-rose-300 dark:hover:border-rose-500/40 flex flex-col"
                >
                  <div className="h-56 relative overflow-hidden bg-slate-200 dark:bg-slate-800">
                    {hotel.hotelImages?.length > 0 ? (
                      <>
                        <Slider {...sliderSettings} className="h-full">
                          {hotel.hotelImages.map((image, index) => (
                            <div key={index} className="h-56 relative">
                              {imageLoading[`${hotel._id}-${index}`] && (
                                <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800 animate-pulse" />
                              )}
                              <img
                                src={getImageUrl(image)}
                                alt={`${hotel.name} ${index + 1}`}
                                className={`w-full h-full object-cover transition-opacity duration-300 ${
                                  imageLoading[`${hotel._id}-${index}`] ? "opacity-0" : "opacity-100"
                                }`}
                                onLoad={() =>
                                  setImageLoading((prev) => ({
                                    ...prev,
                                    [`${hotel._id}-${index}`]: false,
                                  }))
                                }
                                onError={() =>
                                  setImageLoading((prev) => ({
                                    ...prev,
                                    [`${hotel._id}-${index}`]: false,
                                  }))
                                }
                              />
                            </div>
                          ))}
                        </Slider>
                        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-sm text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{hotel.averageRating ? Number(hotel.averageRating).toFixed(1) : "New"}</span>
                        </div>
                      </>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <BedDouble className="w-10 h-10 mb-2" />
                        <span className="text-xs font-medium">No photos available</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors truncate">
                        {hotel.name}
                      </h3>
                    </div>

                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-4">
                      <MapPin className="w-4 h-4 mr-1.5 text-rose-500 shrink-0" />
                      <span className="truncate">
                        {hotel.address?.area}, {hotel.address?.district}
                      </span>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                          Per night
                        </p>
                        <p className="text-base font-extrabold text-slate-900 dark:text-white">
                          ₹{hotel.minPrice || "0"} – ₹{hotel.maxPrice || "0"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/booking/hotel/${hotel._id}`);
                        }}
                        className="tn-btn-primary text-xs px-4 py-2"
                      >
                        View Rooms
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon={BedDouble}
            title={hasSearched ? "No hotels found" : "Search for your ideal stay"}
            description={
              hasSearched
                ? "Try widening your search filters or exploring a nearby city or area."
                : "Enter a hotel name, area, city, or pincode above to browse available stays."
            }
          />
        )}
      </div>
    </div>
  );
};

export default HotelSearchPage;
