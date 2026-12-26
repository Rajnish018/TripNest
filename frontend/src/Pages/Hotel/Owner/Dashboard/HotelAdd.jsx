import React, { useState } from "react";
import { Trash2, Plus, Mail, MapPin, Landmark, Hash, Building2, Globe, Info, ImagePlus } from "lucide-react";

const HotelRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    businessRegNo: "",
    hotelName: "",
    area: "",
    district: "",
    pincode: "",
    longitude: "",
    latitude: "",
    description: "",
    hotelImages: [],
  });

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({ ...prev, hotelImages: [...prev.hotelImages, ...files] }));
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      hotelImages: prev.hotelImages.filter((_, i) => i !== index),
    }));
  };

  const fields = [
    { name: "name", label: "Full Name", icon: Landmark },
    { name: "email", label: "Email", type: "email", icon: Mail },
    { name: "businessName", label: "Business Name", icon: Building2 },
    { name: "businessRegNo", label: "Business Reg. No.", icon: Hash },
    { name: "hotelName", label: "Hotel Name", icon: Landmark },
    { name: "area", label: "Area", icon: MapPin },
    { name: "district", label: "District / City", icon: Globe },
    { name: "pincode", label: "Pincode", icon: Hash },
    { name: "longitude", label: "Longitude", icon: Globe },
    { name: "latitude", label: "Latitude", icon: Globe },
  ];

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-4xl tn-card p-6 sm:p-8">
        <div className="mb-8">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-2">
            Hotel Onboarding
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Register a Hotel
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Add property details, coordinates, and photos to publish on TripNest.
          </p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map(({ name, label, type = "text", icon: Icon }) => (
              <div key={name}>
                <label htmlFor={`ha-${name}`} className="tn-label">
                  {label}
                </label>
                <div className="relative">
                  <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id={`ha-${name}`}
                    type={type}
                    name={name}
                    placeholder={label}
                    value={formData[name]}
                    onChange={handleInputChange}
                    className="tn-input pl-10"
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="ha-desc" className="tn-label">
              Hotel Description
            </label>
            <div className="relative">
              <Info className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <textarea
                id="ha-desc"
                name="description"
                placeholder="Describe your property highlights and surroundings..."
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="tn-input pl-10 resize-none"
              />
            </div>
          </div>

          <div>
            <label className="tn-label">Hotel Photos</label>
            <label className="flex items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-rose-400 cursor-pointer transition-colors text-sm text-slate-600 dark:text-slate-300">
              <ImagePlus className="w-5 h-5 text-rose-500" />
              <span>Click to upload hotel images</span>
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            {formData.hotelImages.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {formData.hotelImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Hotel ${index + 1}`}
                      className="w-20 h-20 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 p-1 rounded-full bg-rose-600 text-white shadow-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="tn-btn-primary w-full py-3">
            <Plus className="w-4 h-4" />
            <span>Register Hotel</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default HotelRegister;
