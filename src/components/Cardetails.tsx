import React from 'react';
import { Button, IconButton, Rating } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';





const CarDetails = ({ car }:any) => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      {/* Car Images Carousel */}
      <div className="w-full flex justify-center">
        <div className="w-full md:w-2/3">
          <img
            src={car.imageUrls[0]}
            alt={car.make + ' ' + car.model}
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>
      </div>

      {/* Car Information */}
      <div className="mt-6">
        <h1 className="text-3xl font-bold text-gray-800">{`${car.make} ${car.model} (${car.year})`}</h1>
        <p className="text-gray-500 mt-2">{car.description}</p>

        {/* Car Features */}
        <div className="flex flex-wrap mt-4">
          <div className="w-1/2 md:w-1/3 flex items-center">
            <LocationOnIcon className="text-gray-600 mr-2" />
            <p className="text-gray-600">{car.location}</p>
          </div>
          <div className="w-1/2 md:w-1/3 flex items-center">
            <LocalGasStationIcon className="text-gray-600 mr-2" />
            <p className="text-gray-600">{`${car.fuelType} | ${car.fuelEfficiency} MPG`}</p>
          </div>
          <div className="w-1/2 md:w-1/3 flex items-center">
            <DirectionsCarIcon className="text-gray-600 mr-2" />
            <p className="text-gray-600">{`${car.type} | ${car.transmission}`}</p>
          </div>
        </div>

        {/* Additional Features */}
        <h2 className="text-2xl font-semibold mt-6">Features</h2>
        <ul className="list-disc list-inside mt-2 text-gray-700">
          {car.additionalFeatures.map((feature:any, index:any) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>

        {/* Pricing and Availability */}
        <div className="mt-6">
          <div className="flex justify-between items-center">
            <div className="text-lg text-gray-800 font-bold">{`$${car.pricePerDay} / day`}</div>
            <div>
              <Rating value={car.ratings.reduce((a:any, b:any) => a + b, 0) / car.ratings.length} precision={0.5} readOnly />
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">{`Available: ${car.availabilitySchedule}`}</p>
        </div>

        {/* Insurance and Restrictions */}
        <h2 className="text-2xl font-semibold mt-6">Insurance & Age Restrictions</h2>
        <p className="text-gray-700 mt-2">{car.insuranceInfo}</p>
        <p className="text-gray-700 mt-2">{car.ageRestrictions}</p>

        {/* Terms and Conditions */}
        <h2 className="text-2xl font-semibold mt-6">Terms & Conditions</h2>
        <p className="text-gray-700 mt-2">{car.termsAndConditions}</p>

        {/* Emergency Contact */}
        <h2 className="text-2xl font-semibold mt-6">Emergency Contact</h2>
        <p className="text-gray-700 mt-2">{car.emergencyContact}</p>

        {/* Book Now Button */}
        <div className="mt-8">
          <Button variant="contained" color="primary" size="large" endIcon={<ArrowForwardIosIcon />}>
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails



 
