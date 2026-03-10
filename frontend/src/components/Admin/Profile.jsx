import { useState, useEffect } from "react";
import { admin_info, update_admin_info } from "../../api/api";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState({
    username: "",
    email: "",
  });

  useEffect(() => {
    fetchAdminInfo();
  }, []);

  const fetchAdminInfo = async () => {
    setLoading(true);
    try {
      let res = await admin_info();
      if (res?.data?.success) {
        setUser({
          username: res.data.admin_info.username,
          email: res.data.admin_info.email,
        });
      }
    } catch (err) {
      console.error("Fetch Admin Info Error:", err);
      alert("Failed to fetch admin info");
    } finally {
      setLoading(false);
    }
  };

  const updateAdminInfoHandler = async () => {
    setSaving(true);
    try {
      const res = await update_admin_info(user);
      if (res?.data?.success) {
        alert("Admin info updated successfully");
        setIsEditing(false);
        fetchAdminInfo();
      } else {
        alert("Update failed. Try again.");
      }
    } catch (err) {
      console.error("Update Admin Info Error:", err);
      alert("Error updating admin info");
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    updateAdminInfoHandler();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-6 transition-all duration-300">
        {/* Profile Header */}
        <div className="flex flex-col items-center">
          <img
            src="https://i.pravatar.cc/120"
            alt="profile"
            className="w-24 h-24 rounded-full border-4 border-blue-500 shadow-md"
          />
          <h2 className="text-2xl font-semibold mt-3">{user.username}</h2>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>

        {/* Profile Info */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              type="text"
              name="username"
              value={user.username}
              onChange={handleChange}
              disabled={!isEditing || saving}
              className={`w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${
                !isEditing ? "bg-gray-100" : ""
              }`}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              disabled={!isEditing || saving}
              className={`w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${
                !isEditing ? "bg-gray-100" : ""
              }`}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          {isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(false)}
                disabled={saving}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}