import React, { useState, useEffect } from "react";
import { Hotel, CheckCircle2, Clock, Eye, X } from "lucide-react";
import { PageHeader, StatCard, EmptyState, LoadingState } from "../../Components/ui/index.js";
import { showSuccess, showError } from "../../utils/alerts.js";

function SuperHotelAdmin() {
  const [approvedOwners, setApprovedOwners] = useState([]);
  const [unapprovedOwners, setUnapprovedOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("unapproved");
  const [ownerHotels, setOwnerHotels] = useState([]);
  const [showHotelsModal, setShowHotelsModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [currentAction, setCurrentAction] = useState({ type: "", ownerId: null });
  const [selectedOwner, setSelectedOwner] = useState(null);
  const [showOwnerModal, setShowOwnerModal] = useState(false);

  const fetchApprovedOwners = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/hotel/owner/admin/get-approved-hotel-owner`,
        { method: "GET", headers: { "Content-Type": "application/json" }, credentials: "include" }
      );
      const data = await response.json();
      if (response.ok) setApprovedOwners(data.data || []);
      else setError(data.message || "Failed to fetch approved hotel owners.");
    } catch {
      setError("An error occurred while fetching approved hotel owners.");
    }
  };

  const fetchUnapprovedOwners = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/hotel/owner/admin/get-unapproved-hotel-owner`,
        { method: "GET", headers: { "Content-Type": "application/json" }, credentials: "include" }
      );
      const data = await response.json();
      if (response.ok) setUnapprovedOwners(data.data || []);
      else setError(data.message || "Failed to fetch unapproved hotel owners.");
    } catch {
      setError("An error occurred while fetching unapproved hotel owners.");
    } finally {
      setLoading(false);
    }
  };

  const fetchOwnerHotels = async (ownerId) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/hotel/admin/get-owner-hotels`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ ownerId }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setOwnerHotels(data.data || []);
        setShowHotelsModal(true);
      } else {
        showError("Error", data.message || "Failed to fetch owner hotels");
      }
    } catch {
      showError("Error", "An error occurred while fetching owner hotels");
    }
  };

  const handleConfirmation = async (confirmed) => {
    setShowConfirmationModal(false);
    if (!confirmed) return;

    const { type, ownerId } = currentAction;
    setLoading(true);
    try {
      const endpoint =
        type === "approve"
          ? "/api/hotel/owner/admin/approve-owner"
          : "/api/hotel/owner/admin/reject-owner";
      const response = await fetch(`${import.meta.env.VITE_API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ hotelId: ownerId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Action failed");

      await Promise.all([fetchApprovedOwners(), fetchUnapprovedOwners()]);
      showSuccess("Success", data.message || `Owner ${type}d successfully.`);
    } catch (err) {
      showError("Error", err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovedOwners();
    fetchUnapprovedOwners();
  }, []);

  const list = activeTab === "unapproved" ? unapprovedOwners : approvedOwners;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Partner Approvals"
        title="Hotel Partner Management"
        subtitle="Review new hotel owner applications and oversee approved properties."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Hotel} label="Total Partners" value={approvedOwners.length + unapprovedOwners.length} color="rose" />
        <StatCard icon={Clock} label="Pending Approval" value={unapprovedOwners.length} color="amber" />
        <StatCard icon={CheckCircle2} label="Approved Owners" value={approvedOwners.length} color="emerald" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 w-fit">
        {[
          { id: "unapproved", label: `Pending (${unapprovedOwners.length})` },
          { id: "approved", label: `Approved (${approvedOwners.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState label="Loading hotel partners..." />
      ) : error ? (
        <div className="rounded-xl p-4 bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-400 text-sm">
          {error}
        </div>
      ) : list.length === 0 ? (
        <EmptyState
          icon={Hotel}
          title={activeTab === "unapproved" ? "No pending approvals" : "No approved owners yet"}
          description="Partner applications will appear here as they register."
        />
      ) : (
        <div className="tn-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Business Name</th>
                  <th className="px-5 py-3.5 font-semibold">Reg. No.</th>
                  <th className="px-5 py-3.5 font-semibold">Owner</th>
                  <th className="px-5 py-3.5 font-semibold">Email</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {list.map((owner) => (
                  <tr key={owner._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{owner.bussinessName}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">{owner.bussinessRegNo}</td>
                    <td className="px-5 py-4 text-slate-700 dark:text-slate-300">{owner.name}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-400">{owner.email}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {activeTab === "unapproved" ? (
                          <>
                            <button
                              onClick={() => {
                                setCurrentAction({ type: "approve", ownerId: owner._id });
                                setShowConfirmationModal(true);
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => {
                                setCurrentAction({ type: "reject", ownerId: owner._id });
                                setShowConfirmationModal(true);
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white cursor-pointer"
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => {
                              setSelectedOwner(owner);
                              setShowOwnerModal(true);
                            }}
                            className="tn-btn-secondary text-xs py-1.5 px-3"
                          >
                            <Eye className="w-3.5 h-3.5" /> Details
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Owner Details Modal */}
      {showOwnerModal && selectedOwner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-lg p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Owner Details</h3>
              <button onClick={() => setShowOwnerModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-5 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2">Personal</p>
                <p><span className="text-slate-500">Name:</span> {selectedOwner.name}</p>
                <p className="mt-1"><span className="text-slate-500">Email:</span> {selectedOwner.email}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2">Business</p>
                <p><span className="text-slate-500">Name:</span> {selectedOwner.bussinessName}</p>
                <p className="mt-1"><span className="text-slate-500">Reg No:</span> {selectedOwner.bussinessRegNo}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button onClick={() => setShowOwnerModal(false)} className="tn-btn-secondary text-sm">Close</button>
              <button
                onClick={() => {
                  setShowOwnerModal(false);
                  fetchOwnerHotels(selectedOwner._id);
                }}
                className="tn-btn-primary text-sm"
              >
                View Hotels
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hotels Modal */}
      {showHotelsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-2xl p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Owner&apos;s Hotels</h3>
              <button onClick={() => setShowHotelsModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            {ownerHotels.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">No hotels registered yet.</p>
            ) : (
              <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-xs uppercase">
                    <tr>
                      <th className="p-3 font-semibold">Hotel Name</th>
                      <th className="p-3 font-semibold">Location</th>
                      <th className="p-3 font-semibold">Rooms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {ownerHotels.map((hotel) => (
                      <tr key={hotel._id || hotel.id}>
                        <td className="p-3 font-semibold">{hotel.name}</td>
                        <td className="p-3 text-slate-500">
                          {hotel.address?.area}, {hotel.address?.district}, {hotel.address?.pincode}
                        </td>
                        <td className="p-3">{hotel.totalRooms || "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="tn-card w-full max-w-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              {currentAction.type === "approve" ? "Approve Hotel Owner" : "Reject Hotel Owner"}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Are you sure you want to {currentAction.type} this owner?
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => handleConfirmation(false)} className="tn-btn-secondary text-sm">
                Cancel
              </button>
              <button
                onClick={() => handleConfirmation(true)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer ${
                  currentAction.type === "approve"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                {currentAction.type === "approve" ? "Approve" : "Reject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SuperHotelAdmin;
