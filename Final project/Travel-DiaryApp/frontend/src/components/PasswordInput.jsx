import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const toggleShowPassword = () => setIsShowPassword(!isShowPassword);

  return (
    <div className="flex items-center bg-gray-50 px-4 py-2 rounded-lg mb-3 border border-gray-200 shadow-sm">
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Enter Your Password"}
        className="w-full text-sm bg-transparent py-2 mr-3 rounded-lg outline-none"
        type={isShowPassword ? "text" : "password"}
      />
      {isShowPassword ? (
        <FaRegEye
          size={20}
          className="text-blue-500 cursor-pointer hover:text-blue-600 transition"
          onClick={toggleShowPassword}
        />
      ) : (
        <FaRegEyeSlash
          size={20}
          className="text-gray-400 cursor-pointer hover:text-gray-600 transition"
          onClick={toggleShowPassword}
        />
      )}
    </div>
  );
};

export default PasswordInput;
