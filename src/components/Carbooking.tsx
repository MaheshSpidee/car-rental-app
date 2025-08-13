import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useLocation } from "react-router-dom";
import { useState } from "react";

const CarBooking = () => {
  const location = useLocation();
  const car = location.state?.car;
  console.log(car, "car");

  const formatForDateTimeLocal = (isoDate: string) => {
    const date = new Date(isoDate);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const [showCouponInput, setShowCouponInput] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Back Link */}
      <div className="flex items-center mb-4 cursor-pointer space-x-2">
        <FontAwesomeIcon icon={faArrowLeft} />
        <NavLink to={"/cars"} className="text-lg font-medium">
          Back
        </NavLink>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left / Main Content */}
        <div className="md:col-span-2">
          {/* Main Image */}
          <img
            src={car?.imageUrls[0]}
            alt={car?.model}
            className="w-full rounded-lg mb-4 object-cover"
          />

          {/* Thumbnails */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {car?.imageUrls.slice(0, 4).map((url, idx) => (
              <img
                key={idx}
                src={url}
                alt={car?.model}
                className="w-full h-24 sm:h-32 rounded-lg object-cover"
              />
            ))}
          </div>

          {/* Title & Specs */}
          <h1 className="text-2xl font-bold mb-2">
            {`${car?.make} ${car?.model}`}
          </h1>
          <p className="text-gray-600 mb-4">
            {car?.transmission} | {car?.fuelType} | {car?.seats} Seats
          </p>

          {/* Quick Icons */}
          <div className="flex flex-wrap items-center mb-4 gap-4 text-xl">
            <i className="fas fa-car"></i>
            <i className="fas fa-gas-pump"></i>
          </div>

          {/* Detailed Specs */}
          <div className="bg-white p-4 rounded-lg shadow-md mb-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <i className="fas fa-car text-red-500 text-2xl mb-2"></i>
                <p>Body: {car?.type}</p>
              </div>
              <div>
                <i className="fas fa-tachometer-alt text-red-500 text-2xl mb-2"></i>
                <p>Mileage: {car?.fuelEfficiency} kmpl</p>
              </div>
              <div>
                <i className="fas fa-calendar-alt text-red-500 text-2xl mb-2"></i>
                <p>Year: {car?.year}</p>
              </div>
              <div>
                <i className="fas fa-cogs text-red-500 text-2xl mb-2"></i>
                <p>Engine: {car?.engineCapacity} CC</p>
              </div>
              <div>
                <i className="fas fa-chair text-red-500 text-2xl mb-2"></i>
                <p>Seating: {car?.seats}</p>
              </div>
              <div>
                <i className="fas fa-cogs text-red-500 text-2xl mb-2"></i>
                <p>Gear: {car?.gears}</p>
              </div>
              <div>
                <i className="fas fa-snowflake text-red-500 text-2xl mb-2"></i>
                <p>AC: {car?.transmission}</p>
              </div>
              <div>
                <i className="fas fa-gas-pump text-red-500 text-2xl mb-2"></i>
                <p>Fuel: {car?.fuelType}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right / Booking Form */}
        <div className="bg-white p-4 rounded-lg shadow-md mt-8 md:mt-0">
          <h2 className="text-xl font-bold mb-4">Booking form</h2>

          {/* Pick-up Date */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Pick-up Date</label>
            <input
              type="datetime-local"
              className="w-full p-2 border rounded"
              value={formatForDateTimeLocal(car?.from)}
              disabled
            />
          </div>

          {/* Drop-off Date */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Drop-off Date</label>
            <input
              type="datetime-local"
              className="w-full p-2 border rounded"
              value={formatForDateTimeLocal(car?.to)}
              disabled
            />
          </div>

          {/* Wallet & Offers */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Wallet & Offers</label>
            <div className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                onChange={(e) => setShowCouponInput(e.target.checked)}
              />
              <span>Apply Coupon</span>
            </div>
            {showCouponInput && (
              <div className="mt-2">
                <input
                  type="text"
                  name="coupon"
                  className="w-full p-2 border rounded text-black"
                  placeholder="Enter your coupon"
                />
              </div>
            )}
          </div>

          {/* Protection Packages */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Trip Protection Package
            </label>
            <div className="flex flex-col gap-2">
              <label className="flex items-center">
                <input type="radio" name="package" className="mr-2" />
                <span>Basic (INR {car?.pricePerDay} + 199)</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="package"
                  className="mr-2"
                  defaultChecked
                />
                <span>Standard (INR {car?.pricePerDay} + 299)</span>
              </label>
              <label className="flex items-center">
                <input type="radio" name="package" className="mr-2" />
                <span>Peace of Mind (INR {car?.pricePerDay} + 399)</span>
              </label>
            </div>
          </div>

          {/* Total Price */}
          <div className="text-right mb-4">
            <span className="text-xl font-bold">INR 1,520</span>
          </div>

          {/* Continue Button */}
          <button className="w-full bg-red-500 text-white py-2 rounded">
            {localStorage.getItem("profile")
              ? "CONTINUE FOR PAYMENT"
              : "LOGIN TO CONTINUE FOR PAYMENT"}
          </button>
        </div>
      </div>

      {/* Ratings and Reviews (Moved to the end) */}
      <h2 className="text-xl font-bold mb-2 mt-8">Ratings and reviews</h2>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex items-center mb-4">
          <img
            src="https://placehold.co/100x100"
            alt="Reviewer"
            className="w-16 h-16 rounded-full mr-4 object-cover"
          />
          <div>
            <p className="font-bold">Lavanya, Chennai</p>
            <p>
              Booked a car for a family trip which was very comfortable and
              in great condition
            </p>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-2 h-2 bg-red-500 rounded-full mx-1"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
          <div className="w-2 h-2 bg-gray-300 rounded-full mx-1"></div>
        </div>
      </div>
    </div>
  );
};

export default CarBooking;
