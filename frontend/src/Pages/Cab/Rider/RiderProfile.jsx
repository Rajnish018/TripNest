import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Key, User, Star, Clock, Mail, Phone, MapPin, Pencil } from "lucide-react";
import { StatCard } from "../../../Components/ui/index.js";

const EditProfileModal = ({ isOpen, onClose, onSave, riderDetails, setRiderDetails }) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave();
    setIsSaving(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="tn-card w-full max-w-md p-6 relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Edit Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {["name", "email", "phone", "address"].map((field) => (
                <div key={field}>
                  <label className="tn-label capitalize">{field}</label>
                  <input
                    name={field}
                    value={riderDetails[field]}
                    onChange={(e) => setRiderDetails({ ...riderDetails, [field]: e.target.value })}
                    className="tn-input"
                    required
                  />
                </div>
              ))}
              <button type="submit" disabled={isSaving} className="tn-btn-primary w-full py-2.5">
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ChangePasswordModal = ({ isOpen, onClose, onSavePassword }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChanging, setIsChanging] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return;
    setIsChanging(true);
    await onSavePassword(currentPassword, newPassword);
    setIsChanging(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="tn-card w-full max-w-md p-6 relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-5 flex items-center gap-2">
              <Lock className="w-5 h-5 text-rose-500" /> Change Password
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="tn-label">Current Password</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="tn-input" required />
              </div>
              <div>
                <label className="tn-label">New Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="tn-input" required />
              </div>
              <div>
                <label className="tn-label">Confirm Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="tn-input" required />
              </div>
              <button type="submit" disabled={isChanging} className="tn-btn-primary w-full py-2.5">
                <Key className="w-4 h-4" />
                {isChanging ? "Updating..." : "Update Password"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const RiderProfile = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [riderDetails, setRiderDetails] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 890",
    address: "123 Main Street, New York, USA",
    totalRides: 245,
    rating: 4.8,
    cancellationRate: 2.4,
    avatar: "https://i.pinimg.com/280x280_RS/8d/35/e0/8d35e05e1a89c8a252452d03b8adff24.jpg",
  });

  const rideHistory = [
    { date: "2025-03-15", pickup: "Central Park", dropoff: "Times Square", fare: "₹450" },
    { date: "2025-03-14", pickup: "Empire State", dropoff: "Brooklyn Bridge", fare: "₹680" },
    { date: "2025-03-13", pickup: "Downtown", dropoff: "Airport Terminal 2", fare: "₹920" },
  ];

  return (
    <div className="tn-page py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="tn-card p-8 flex flex-col sm:flex-row items-center gap-6">
          <img
            src={riderDetails.avatar}
            alt={riderDetails.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-rose-500/20 shadow-md"
          />
          <div className="flex-1 text-center sm:text-left">
            <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-2">
              Verified Driver
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {riderDetails.name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{riderDetails.email}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIsEditModalOpen(true)} className="tn-btn-primary text-sm">
              <Pencil className="w-4 h-4" /> Edit Profile
            </button>
            <button onClick={() => setIsPasswordModalOpen(true)} className="tn-btn-secondary text-sm">
              <Key className="w-4 h-4" /> Password
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={User} label="Total Rides" value={riderDetails.totalRides} color="sky" />
          <StatCard icon={Star} label="Rating" value={`${riderDetails.rating}/5`} color="amber" />
          <StatCard icon={Clock} label="Cancellation" value={`${riderDetails.cancellationRate}%`} color="rose" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 tn-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Contact Details</h2>
            {[
              { icon: Mail, label: "Email", value: riderDetails.email },
              { icon: Phone, label: "Phone", value: riderDetails.phone },
              { icon: MapPin, label: "Address", value: riderDetails.address },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <Icon className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 tn-card overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Rides</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 dark:bg-slate-800/80 text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Pickup</th>
                    <th className="px-5 py-3 font-semibold">Drop-off</th>
                    <th className="px-5 py-3 font-semibold">Fare</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {rideHistory.map((ride, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-5 py-3.5 text-slate-500">{ride.date}</td>
                      <td className="px-5 py-3.5 font-medium">{ride.pickup}</td>
                      <td className="px-5 py-3.5">{ride.dropoff}</td>
                      <td className="px-5 py-3.5 font-bold text-rose-600 dark:text-rose-400">{ride.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={async () => {}}
        riderDetails={riderDetails}
        setRiderDetails={setRiderDetails}
      />
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSavePassword={async () => {}}
      />
    </div>
  );
};

export default RiderProfile;
