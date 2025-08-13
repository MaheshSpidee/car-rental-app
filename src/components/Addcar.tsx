import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { postApiWithToken } from "../../src/services/apiService";
import { FaImage } from "react-icons/fa";
import "../App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useCarContext } from "../context/Addcarcontext";
import GooglePlacesAutocomplete, { geocodeByPlaceId } from "react-google-places-autocomplete";

const Addcar = () => {
  const {
    carType,
    setCarType,
    formData,
    setFormData,
    selectedImages,
    setSelectedImages,
    mainImage,
    setMainImage,
  } = useCarContext();

  const inputRef = useRef<HTMLInputElement>(null);

  const [zoomPos, setZoomPos] = useState({ x: 100, y: 100 });
  const [isZoomActive, setIsZoomActive] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedImages.length !== 0) {
      handleUpload();
    }
  }, [selectedImages]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const filesArray = Array.from(event.target.files);
      setSelectedImages(filesArray);
      setMainImage(URL.createObjectURL(filesArray[0])); // Set first image as main image
    }
  };

  const handleImageClick = (image: File) => {
    setMainImage(URL.createObjectURL(image)); // Update main image when a smaller image is clicked
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "to" && new Date(formData.from) >= new Date(value)) {
      toast.warning("End date and time must be after start date and time!");
      return;
    }
    setFormData({ ...formData, [name]: value });
  };

  const getCurrentDateTimeLocal = () => {
    const now = new Date();
    now.setSeconds(0, 0);
    return now.toISOString().slice(0, 16);
  };

  const handleUpload = async () => {
    if (selectedImages.length === 0) {
      alert("Please select files first!");
      return;
    }

    const imageFormData = new FormData();
    for (let i = 0; i < selectedImages.length; i++) {
      if (selectedImages[i] instanceof File) {
        imageFormData.append("files", selectedImages[i]);
      } else {
        console.error("Invalid file detected:", selectedImages[i]);
      }
    }

    try {
      const response = await postApiWithToken(
        "/utils/upload-images",
        imageFormData,
        1
      );
      if (response?.files)
        setFormData({ ...formData, imageUrls: response.files });
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    console.log(selectedImages, "hello");
    console.log(formData);

    try {
      const response: any = await postApiWithToken("/cars/car", formData);
      console.log("🚀 ~ handleSubmit ~ response:", response);
      if (response.code == 200) {
        toast.success(response.message || "Car added successfully!");
        resetForm();
        navigate("/");
      } else {
        toast.error(response.message || "Failed to add car.");
      }
    } catch (error) {
      console.log("🚀 ~ handleSubmit ~ error:", error);
      toast.error("An error occurred during submission. Please try again.");
    }
  };

  // Function to reset form data
  const resetForm = () => {
    setFormData({
      make: "",
      model: "",
      year: "",
      color: "",
      type: "",
      transmission: "",
      fuelType: "",
      fuelEfficiency: "",
      seats: "",
      doors: "",
      pricePerDay: "",
      available: "",
      gears: "",
      location: "",
      insuranceInfo: "",
      mileageLimit: "",
      additionalFeatures: [],
      status: "",
      additionalNotes: "",
      description: "",
      imageUrls: [],
      engineCapacity: "",
      maintenanceHistory: [],
      ageRestrictions: "",
      damageRecords: [],
      licensePlate: "",
      carRegistrationNumber: "",
      environmentalFeatures: "",
      paymentIntegration: false,
      termsAndConditions: "",
      emergencyContact: "",
      discounts: [],
      bookingHistory: [],
      reviews: [],
      ratings: [],
      from: "",
      to: "",
    });

    setSelectedImages([]);
    setMainImage(null);
    if (inputRef.current) {
      inputRef.current.value = ""; // Reset file input field
    }
  };

  const handleMouseMove = (e: any) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const [selectedPlace, setSelectedPlace] = useState<any>(null);

  const handleSelect = async (place: any) => {
      console.log("Place selected:", place);  // Debug log
      setSelectedPlace(place); // Needed for keeping Autocomplete display correct
  
      if (place?.value?.place_id) {
        try {
          const results = await geocodeByPlaceId(place.value.place_id);
          const formattedAddress = results[0]?.formatted_address;
          if (formattedAddress) {
            // setLocation(formattedAddress); // This updates the parent state
            formData.location = formattedAddress;
            console.log("Formatted Address:", formattedAddress);
            
          }
        } catch (error) {
          console.error("Error geocoding the place:", error);
        }
      }
    };
    
  return (
    <div className="p-4 bg-gray-100 min-h-screen flex">
      {/* <ToastContainer position="top-right" autoClose={3000} /> */}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-[900px] max-w-7xl space-y-6"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Car Listing Form
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {/* Make */}
          <div>
            <label className="block mb-2 font-medium">Make</label>
            <input
              type="text"
              name="make"
              value={formData.make}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Model */}
          <div>
            <label className="block mb-2 font-medium">Model</label>
            <input
              type="text"
              name="model"
              value={formData.model}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* from */}
          <div>
            <label className="block mb-2 font-medium">Available from</label>
            <input
              type="datetime-local"
              name="from"
              value={formData?.from}
              onChange={handleChange}
              className="text-green-500"
              min={getCurrentDateTimeLocal()}
            />
          </div>

          {/* to */}
          <div>
            <label className="block mb-2 font-medium">Available to</label>
            <input
              type="datetime-local"
              name="to"
              value={formData.to}
              onChange={handleChange}
              className="text-red-500"
              min={formData?.from}
            />
          </div>

          {/* Year */}
          <div>
            <label className="block mb-2 font-medium">Year</label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Year</option>
              {[...Array(6)].map((_, i) => {
                const year = new Date().getFullYear() - i;
                return (
                  <option key={i} value={year}>
                    {year}
                  </option>
                );
              })}
            </select>
          </div>

          {/* Color */}
          <div>
            <label className="block mb-2 font-medium">Color</label>
            <input
              type="color"
              name="color"
              value={formData.color || "#ffffff"}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Type */}
          <div>
            <label className="block mb-2 font-medium">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Type</option>
              <option value="1">Sedan</option>
              <option value="2">Hatchback</option>
              <option value="3">SUV</option>
              <option value="4">Convertible</option>
              <option value="5">Jeep</option>
            </select>
          </div>

          {/* Transmission */}
          <div>
            <label className="block mb-2 font-medium">Transmission</label>
            <select
              name="transmission"
              value={formData.transmission}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Transmission</option>
              <option value="Automatic"> Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>

          {/* Fuel Type */}
          <div>
            <label className="block mb-2 font-medium">Fuel Type</label>
            <select
              name="fuelType"
              value={formData.fuelType}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Fuel Type</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG">CNG</option>
              <option value="Electric">Electric</option>
            </select>
          </div>

          {/* Fuel Efficiency */}
          <div>
            <label className="block mb-2 font-medium">
              Fuel Efficiency (KM/L)
            </label>
            <input
              type="number"
              name="fuelEfficiency"
              value={formData.fuelEfficiency}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Seats */}
          <div>
            <label className="block mb-2 font-medium">Seats</label>
            <input
              type="number"
              name="seats"
              value={formData.seats}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Doors */}
          <div>
            <label className="block mb-2 font-medium">Doors</label>
            <input
              type="number"
              name="doors"
              value={formData.doors}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Price Per Day */}
          <div>
            <label className="block mb-2 font-medium">Price Per Day (₹)</label>
            <input
              type="number"
              name="pricePerDay"
              value={formData.pricePerDay}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Availability */}
          <div>
            <label className="block mb-2 font-medium">Availability</label>
            <select
              name="available"
              value={formData?.available}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select Availability</option>
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          {/* Gears */}
          <div>
            <label className="block mb-2 font-medium">Gears</label>
            <input
              type="number"
              name="gears"
              value={formData?.gears}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block mb-2 font-medium">Location</label>
            <GooglePlacesAutocomplete
              selectProps={{
                value: selectedPlace,
                onChange: handleSelect,
                placeholder: "Enter a location",
                isClearable: true,
                styles: {
                  control: (provided) => ({
                    ...provided,
                    borderColor: "#2563eb",
                    boxShadow: "none",
                    "&:hover": { borderColor: "#1d4ed8" },
                    minHeight: "40px",
                  }),
                  option: (provided, state) => ({
                    ...provided,
                    backgroundColor: state.isFocused ? "#2563eb" : "#fff",
                    color: state.isFocused ? "#fff" : "#000",
                    fontWeight: state.isFocused ? "bold" : "normal",
                    padding: 10,
                  }),
                },
              }}
            />
          </div>
          {/* Insurance Info */}
          <div>
            <label className="block mb-2 font-medium">Insurance Info</label>
            <input
              type="text"
              name="insuranceInfo"
              value={formData.insuranceInfo}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Mileage Limit */}
          <div>
            <label className="block mb-2 font-medium">Mileage Limit</label>
            <input
              type="number"
              name="mileageLimit"
              value={formData.mileageLimit}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
          {/* Availability Schedule */}
          <div>
            <label className="block mb-2 font-medium">
              Engine Capacity (CC)
            </label>
            <input
              type="text"
              name="engineCapacity"
              value={formData?.engineCapacity}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* License Plate */}
          <div>
            <label className="block mb-2 font-medium">License Plate</label>
            <input
              type="text"
              name="licensePlate"
              value={formData.licensePlate}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Car Registration Number */}
          <div>
            <label className="block mb-2 font-medium">
              Car Registration Number
            </label>
            <input
              type="text"
              name="carRegistrationNumber"
              value={formData.carRegistrationNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
          {/* Emergency Contact */}
          <div>
            <label className="block mb-2 font-medium">Emergency Contact</label>
            <input
              type="text"
              name="emergencyContact"
              value={formData.emergencyContact}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Age Restrictions */}
          <div>
            <label className="block mb-2 font-medium">Age Restrictions</label>
            <input
              type="text"
              name="ageRestrictions"
              value={formData.ageRestrictions}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          {/* Image URLs */}
          <div>
            <label className="block mb-2 font-medium">Images</label>
            <div className="image-upload-container">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                ref={inputRef}
                multiple
                style={{ display: "none" }}
                className="input-upload"
              />
              <button
                type="button"
                onClick={() => {
                  if (inputRef.current) {
                    inputRef.current.click();
                  }
                }}
                className="upload-button"
              >
                <FaImage className="upload-icon" />
                <span className="upload-text">Choose Image</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows={3}
            />
          </div>

          {/* Additional Features */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">
              Additional Features
            </label>
            <textarea
              name="additionalFeatures"
              value={formData.additionalFeatures.join(", ")}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "additionalFeatures",
                    value: e.target.value.split(", "),
                  },
                })
              }
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter features separated by commas"
            />
          </div>

          {/* Maintenance History */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">
              Maintenance History
            </label>
            <textarea
              name="maintenanceHistory"
              value={formData.maintenanceHistory.join(", ")}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "maintenanceHistory",
                    value: e.target.value.split(", "),
                  },
                })
              }
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter maintenance records separated by commas"
            />
          </div>

          {/* Damage Records */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">Damage Records</label>
            <textarea
              name="damageRecords"
              value={formData.damageRecords.join(", ")}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "damageRecords",
                    value: e.target.value.split(", "),
                  },
                })
              }
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter damage records separated by commas"
            />
          </div>

          {/* Promotional Images */}
          {/* <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">Promotional Images</label>
            <textarea
              name="promotionalImages"
              value={formData.promotionalImages.join(", ")}
              onChange={(e) =>
                handleChange({
                  target: {
                    name: "promotionalImages",
                    value: e.target.value.split(", "),
                  },
                })
              }
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter URLs separated by commas"
            />
          </div> */}

          {/* Terms and Conditions */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">
              Terms and Conditions
            </label>
            <textarea
              name="termsAndConditions"
              value={formData.termsAndConditions}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows={3}
            />
          </div>

          {/* Discounts */}
          {/* <div>
            <label className="block mb-2 font-medium">Discounts</label>
            <textarea
              name="discounts"
              value={formData.discounts.join(", ")}
              onChange={(e) => handleChange({ target: { name: 'discounts', value: e.target.value.split(", ") } })}
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter discount codes separated by commas"
            />
          </div> */}

          {/* Booking History */}
          {/* <div>
            <label className="block mb-2 font-medium">Booking History</label>
            <textarea
              name="bookingHistory"
              value={formData.bookingHistory.join(", ")}
              onChange={(e) => handleChange({ target: { name: 'bookingHistory', value: e.target.value.split(", ") } })}
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter booking IDs separated by commas"
            />
          </div> */}

          {/* Reviews */}
          {/* <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">Reviews</label>
            <textarea
              name="reviews"
              value={formData.reviews.join(", ")}
              onChange={(e) => handleChange({ target: { name: 'reviews', value: e.target.value.split(", ") } })}
              className="w-full p-2 border rounded"
              rows={3}
              placeholder="Enter review IDs separated by commas"
            />
          </div> */}

          {/* Environmental Features */}
          <div className="sm:col-span-2">
            <label className="block mb-2 font-medium">
              Environmental Features
            </label>
            <textarea
              name="environmentalFeatures"
              value={formData.environmentalFeatures}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows={3}
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>

      {/* Show error message */}

      <div className="p-4 bg-gray-100 min-h-screen flex flex-col items-center ml-4">
        {/* Main Image with Zoom */}
        {mainImage && (
          <div
            className="h-64 border rounded-lg overflow-hidden mb-4 w-[400px] group"
            onMouseEnter={() => setIsZoomActive(true)}
            onMouseLeave={() => setIsZoomActive(false)}
            onMouseMove={handleMouseMove}
          >
            <img
              src={mainImage}
              alt="Main"
              className="w-full h-full object-cover border-red-100 border-2 rounded-lg shadow-lg"
            />

            {/* Zoomed-in View */}
            {isZoomActive && (
              <div
                className="absolute top-[80px] left-[400px] w-[500px] h-[400px] border border-gray-300 shadow-lg overflow-hidden rounded-lg bg-white"
                style={{
                  backgroundImage: `url(${mainImage})`,
                  backgroundSize: "200%",
                  backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              />
            )}
          </div>
        )}

        {/* Other Images */}
        <div className="flex gap-2">
          {selectedImages.map((image, index) => (
            <div
              key={index}
              className="w-20 h-20 border rounded overflow-hidden cursor-pointer hover:border-2 hover:border-blue-500"
              onMouseEnter={() => handleImageClick(image)}
            >
              <img
                src={URL.createObjectURL(image)}
                alt={`img-${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Addcar;
