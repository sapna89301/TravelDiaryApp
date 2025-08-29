import React, { useEffect, useRef, useState } from "react";
import { BsUpload } from "react-icons/bs";
import { MdDeleteOutline } from "react-icons/md";

const ImageSelector = ({ image, setImage, handleDeleteImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) setImage(file);
  };

  const onChooseFile = () => inputRef.current.click();

  const handleRemoveImage = () => {
    setImage(null);
    handleDeleteImage();
  };

  useEffect(() => {
    if (typeof image === "string") setPreviewUrl(image);
    else if (image) setPreviewUrl(URL.createObjectURL(image));
    else setPreviewUrl(null);

    return () => {
      if (previewUrl && typeof previewUrl === "string" && !image) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [image]);

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <button
          className="w-full h-[220px] flex flex-col items-center justify-center gap-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 transition"
          onClick={onChooseFile}
        >
          <div className="w-16 h-16 flex items-center justify-center bg-blue-50 rounded-full border border-blue-100">
            <BsUpload className="text-3xl text-blue-500" />
          </div>
          <p className="text-sm text-gray-500">Browse image files to upload</p>
        </button>
      ) : (
        <div className="w-full relative">
          <img
            src={previewUrl}
            alt="Selected"
            className="w-full h-[300px] object-cover rounded-lg shadow-sm"
          />
          <button
            className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100 transition"
            onClick={handleRemoveImage}
          >
            <MdDeleteOutline className="text-xl text-red-500" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageSelector;
