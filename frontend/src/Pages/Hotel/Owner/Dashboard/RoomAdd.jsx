import React, { useState } from "react";
import { Trash2, Plus, Hash, Bed, DollarSign, CheckCircle2, ImagePlus, Users, Info } from "lucide-react";

const RoomAdd = () => {
  const [formData, setFormData] = useState({
    hotel_id: "",
    room_type: "",
    room_price_per_day: "",
    status: "available",
    roomImages: [],
    facilities: "",
    max_occupancy: "",
    room_number: "",
  });

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    setFormData((prev) => ({ ...prev, roomImages: [...prev.roomImages, ...files] }));
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      roomImages: prev.roomImages.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  const fields = [
    { name: "hotel_id", label: "Hotel ID", icon: Hash },
    { name: "room_type", label: "Room Type", icon: Bed },
    { name: "room_price_per_day", label: "Price Per Day (₹)", type: "number", icon: DollarSign },
    { name: "status", label: "Status", icon: CheckCircle2 },
    { name: "max_occupancy", label: "Max Occupancy", type: "number", icon: Users },
    { name: "room_number", label: "Room Number", icon: Hash },
  ];

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-4xl tn-card p-6 sm:p-8">
        <div className="mb-8">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-2">
            Room Inventory
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Add a Room
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure room details, pricing, amenities, and photos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map(({ name, label, type = "text", icon: Icon }) => (
              <div key={name}>
                <label htmlFor={`ra-${name}`} className="tn-label">
                  {label}
                </label>
                <div className="relative">
                  <Icon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id={`ra-${name}`}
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
            <label htmlFor="ra-fac" className="tn-label">
              Facilities (comma-separated)
            </label>
            <div className="relative">
              <Info className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <textarea
                id="ra-fac"
                name="facilities"
                placeholder="Wi-Fi, AC, Breakfast, Balcony..."
                value={formData.facilities}
                onChange={handleInputChange}
                rows={3}
                className="tn-input pl-10 resize-none"
              />
            </div>
          </div>

          <div>
            <label className="tn-label">Room Photos</label>
            <label className="flex items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-rose-400 cursor-pointer transition-colors text-sm text-slate-600 dark:text-slate-300">
              <ImagePlus className="w-5 h-5 text-rose-500" />
              <span>Upload room images</span>
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
            {formData.roomImages.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {formData.roomImages.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={URL.createObjectURL(image)}
                      alt={`Room ${index + 1}`}
                      className="w-20 h-20 object-cover rounded-xl border border-slate-200 dark:border-slate-700"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 p-1 rounded-full bg-rose-600 text-white cursor-pointer"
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
            <span>Add Room</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default RoomAdd;
