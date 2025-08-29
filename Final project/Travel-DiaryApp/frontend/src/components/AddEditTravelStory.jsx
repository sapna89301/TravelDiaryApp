import React, { useState } from "react";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import { MdOutlineDeleteOutline, MdOutlineUpdate } from "react-icons/md";
import DateSelector from "./DateSelector";
import ImageSelector from "./ImageSelector";
import TagInput from "./TagInput";
import axiosInstance from "../utils/axiosInstance";
import moment from "moment";
import { toast } from "react-toastify";
import uploadImage from "../utils/uploadImage";

const moodOptions = [
  { label: "😊 Happy", value: "happy" },
  { label: "😢 Sad", value: "sad" },
  { label: "😎 Cool", value: "cool" },
  { label: "🤩 Excited", value: "excited" },
  { label: "😴 Relaxed", value: "relaxed" },
];

const weatherOptions = [
  { label: "☀️ Sunny", value: "sunny" },
  { label: "🌧️ Rainy", value: "rainy" },
  { label: "❄️ Snowy", value: "snowy" },
  { label: "🌤️ Cloudy", value: "cloudy" },
  { label: "🌪️ Stormy", value: "stormy" },
];

const AddEditTravelStory = ({
  storyInfo,
  type,
  onClose,
  getAllTravelStories,
}) => {
  const [visitedDate, setVisitedDate] = useState(
    storyInfo?.visitedDate || null
  );
  const [title, setTitle] = useState(storyInfo?.title || "");
  const [storyImg, setStoryImg] = useState(storyInfo?.imageUrl || null);
  const [story, setStory] = useState(storyInfo?.story || "");
  const [visitedLocation, setVisitedLocation] = useState(
    storyInfo?.visitedLocation || []
  );
  const [mood, setMood] = useState(storyInfo?.mood || "");
  const [weather, setWeather] = useState(storyInfo?.weather || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddOrUpdateClick = async () => {
    if (!title) return setError("Please enter the title");
    if (!story) return setError("Please enter the story");
    setError("");

    setLoading(true);
    try {
      let imageUrl = storyImg;
      if (storyImg && typeof storyImg === "object") {
        const uploadRes = await uploadImage(storyImg);
        imageUrl = uploadRes.imageUrl || "";
      }

      const payload = {
        title,
        story,
        imageUrl,
        visitedLocation,
        visitedDate: visitedDate
          ? moment(visitedDate).valueOf()
          : moment().valueOf(),
        mood,
        weather,
      };

      if (type === "add") {
        await axiosInstance.post("/travel-story/add", payload);
        toast.success("Story added successfully!");
      } else {
        await axiosInstance.post(
          `/travel-story/edit-story/${storyInfo._id}`,
          payload
        );
        toast.success("Story updated successfully!");
      }

      getAllTravelStories();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const deleteStory = async () => {
    if (!window.confirm("Are you sure you want to delete this story?")) return;
    try {
      setLoading(true);
      await axiosInstance.delete(`/travel-story/delete-story/${storyInfo._id}`);
      toast.success("Story deleted successfully!");
      getAllTravelStories();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete story.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStoryImage = async () => {
    try {
      setLoading(true);
      await axiosInstance.delete("/travel-story/delete-image", {
        params: { imageUrl: storyInfo.imageUrl },
      });
      setStoryImg(null);
      toast.success("Image deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative p-6 bg-white rounded-3xl shadow-lg max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#084d21]/40 scrollbar-track-[#eecaf4]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#084d21]">
          {type === "add" ? "Add Travel Story" : "Update Travel Story"}
        </h2>
        <button
          onClick={onClose}
          className="text-2xl text-gray-400 hover:text-[#084d21] transition"
        >
          <IoMdClose />
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

      {/* Title */}
      <div className="mb-5">
        <label className="block text-lg font-semibold text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Once Upon A Time..."
          className="w-full p-3 rounded-lg outline-none border border-gray-300 focus:border-[#084d21] shadow-sm transition-all duration-300"
        />
      </div>

      {/* Date Selector */}
      <div className="mb-5">
        <label className="block text-lg font-semibold text-gray-700 mb-2">
          Date Visited
        </label>
        <DateSelector date={visitedDate} setDate={setVisitedDate} />
      </div>

      {/* Mood & Weather Selection */}
      <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Mood
          </label>
          <div className="flex flex-wrap gap-2">
            {moodOptions.map((m) => (
              <button
                key={m.value}
                onClick={() => setMood(m.label)}
                className={`px-3 py-1 rounded-full font-medium border transition ${
                  mood === m.label
                    ? "bg-[#084d21] text-white border-[#084d21]"
                    : "bg-white text-gray-800 border-gray-300 hover:bg-[#eecaf4]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Weather
          </label>
          <div className="flex flex-wrap gap-2">
            {weatherOptions.map((w) => (
              <button
                key={w.value}
                onClick={() => setWeather(w.label)}
                className={`px-3 py-1 rounded-full font-medium border transition ${
                  weather === w.label
                    ? "bg-[#c71db9] text-white border-[#c71db9]"
                    : "bg-white text-gray-800 border-gray-300 hover:bg-[#eecaf4]"
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Image Selector */}
      <div className="mb-5">
        <ImageSelector
          image={storyImg}
          setImage={setStoryImg}
          handleDeleteImage={handleDeleteStoryImage}
        />
      </div>

      {/* Story */}
      <div className="mb-5">
        <label className="block text-lg font-semibold text-gray-700 mb-2">
          Story
        </label>
        <textarea
          value={story}
          onChange={(e) => setStory(e.target.value)}
          placeholder="Write your story..."
          rows={8}
          className="w-full p-3 rounded-lg outline-none border border-gray-300 focus:border-[#084d21] shadow-sm transition-all duration-300"
        />
      </div>

      {/* Locations */}
      <div className="mb-5">
        <label className="block text-lg font-semibold text-gray-700 mb-2">
          Visited Locations
        </label>
        <TagInput tags={visitedLocation} setTags={setVisitedLocation} />
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mt-6">
        <button
          onClick={handleAddOrUpdateClick}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-[#084d21] hover:bg-green-700 text-white font-semibold rounded-xl shadow-md transition-all duration-300"
        >
          {type === "add" ? (
            <IoMdAdd className="text-2xl" />
          ) : (
            <MdOutlineUpdate className="text-2xl" />
          )}
          {loading
            ? type === "add"
              ? "ADDING..."
              : "UPDATING..."
            : type === "add"
            ? "ADD STORY"
            : "UPDATE STORY"}
        </button>

        {type === "edit" && (
          <button
            onClick={deleteStory}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-md transition-all duration-300"
          >
            <MdOutlineDeleteOutline className="text-2xl" />
            {loading ? "DELETING..." : "DELETE STORY"}
          </button>
        )}
      </div>
    </div>
  );
};

export default AddEditTravelStory;
