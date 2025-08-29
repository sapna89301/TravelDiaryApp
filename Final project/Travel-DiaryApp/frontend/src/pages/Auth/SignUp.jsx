import React, { useEffect, useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { validateEmail } from "../../utils/helper";
import { useDispatch, useSelector } from "react-redux";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../../redux/slice/userSlice";

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { loading, currentUser } = useSelector((state) => state.user);

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name) {
      setError("Please enter your name.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setError("");

    try {
      dispatch(signInStart());

      const response = await axiosInstance.post("/auth/signup", {
        username: name,
        email,
        password,
      });

      if (response.data) {
        dispatch(signInSuccess(response.data.user));
        localStorage.setItem("token", response.data.token);
        navigate("/");
      } else {
        dispatch(signInFailure("An unexpected error occurred!"));
        setError("An unexpected error occurred!");
      }
    } catch (err) {
      dispatch(signInFailure("An unexpected error occurred!"));
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  useEffect(() => {
    if (!loading && currentUser) {
      navigate("/");
    }
  }, [currentUser, loading, navigate]);

  const galleryItems = [
    {
      img: "https://images.pexels.com/photos/356808/pexels-photo-356808.jpeg",
      quote: "A journey is best measured in friends rather than miles.",
    },
    {
      img: "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg",
      quote: "Adventure is worthwhile.",
    },
    {
      img: "https://images.pexels.com/photos/531602/pexels-photo-531602.jpeg",
      quote: "Travel far enough, you meet yourself.",
    },
    {
      img: "https://images.pexels.com/photos/716421/pexels-photo-716421.jpeg",
      quote: "Travel is the only thing you buy that makes you richer.",
    },
  ];

  return (
    <div className="h-screen w-screen bg-[#eecaf4] flex items-center justify-center">
      <div className="container mx-auto px-5 md:px-20 py-10 flex flex-col md:flex-row items-center justify-center gap-8">
        {/* Left Gallery */}
        <div className="w-full md:w-2/4 grid grid-cols-2 gap-5">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-md transform transition-all duration-500 hover:scale-105"
            >
              <img
                src={item.img}
                alt={`Travel ${index + 1}`}
                className="w-full h-[30vh] md:h-[45vh] object-cover rounded-2xl"
              />
              <div className="absolute bottom-0 w-full bg-[#084d21]/70 text-white p-3 font-medium text-sm md:text-base">
                {item.quote}
              </div>
            </div>
          ))}
        </div>

        {/* Right SignUp Box */}
        <div className="w-full md:w-2/4 bg-white rounded-3xl shadow-lg p-10 flex flex-col justify-center">
          <h1 className="text-6xl md:text-7xl font-bold text-center text-[#084d21] mb-6">
            Create Account
          </h1>

          <form onSubmit={handleSignUp} className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Full Name"
              className="p-3 rounded-lg outline-none border border-gray-300 focus:border-[#084d21] shadow-sm transition-all duration-300"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              className="p-3 rounded-lg outline-none border border-gray-300 focus:border-[#084d21] shadow-sm transition-all duration-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 rounded-lg outline-none border border-gray-300 focus:border-[#084d21] shadow-sm transition-all duration-300"
            />

            {error && <p className="text-red-500 text-xs">{error}</p>}

            <button
              type="submit"
              className="bg-[#084d21] text-white p-3 rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 shadow-md"
              disabled={loading}
            >
              {loading ? "LOADING..." : "SIGN UP"}
            </button>

            <p className="text-center text-gray-500 my-2">Or</p>

            <button
              type="button"
              className="bg-[#c71db9] text-white p-3 rounded-xl font-semibold hover:bg-pink-600 transition-all duration-300 shadow-md"
              onClick={() => navigate("/login")}
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
