// Profile.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOutSuccess } from "../redux/slice/userSlice";
import { getInitials } from "../utils/helper";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);

  if (!currentUser) return null;

  const username = currentUser?.username || currentUser?.name || "User";

  const handleLogout = () => {
    dispatch(signOutSuccess());
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex items-center gap-4 md:gap-6">
      {/* Profile Circle */}
      <div
        className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full text-white font-bold text-xl md:text-2xl shadow-md"
        style={{
          backgroundColor: "#7C3AED", // purple shade (profile circle)
        }}
      >
        {getInitials(username) || "U"}
      </div>

      {/* Username */}
      <p className="text-xl md:text-3xl font-extrabold bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
        {username}
      </p>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="ml-6 px-10 py-4 bg-[#0b9a82] text-white text-lg font-bold rounded-xl shadow-lg 
             hover:bg-[#087a67] hover:scale-105 hover:shadow-xl transition-all duration-300"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
