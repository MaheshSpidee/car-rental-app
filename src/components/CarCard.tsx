 
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Rating from '@mui/material/Rating';

const CarCard = ({ car }:any) => {

    const [value, setValue] =useState<number | null>(2);
    const navigate = useNavigate();

    const handleBooking = () => {
        navigate('/carbooking', { state: { car } });
    };
    
    return (
        <div className="border rounded p-4" key={car.id}>
            <img src={car.imageUrls[0]} alt={car.model} className="w-full mb-4 rounded" style={{ width: '600px', height: '200px' }}/>
            <h3 className="font-semibold">{car.model}</h3>
            <div className="flex items-center mb-2">
                <span className="text-yellow-500"><i className="fas fa-star"></i></span>
                <span className="ml-1">{car.rating}</span>
                <Rating
        name="simple-controlled"
        value={value}
        onChange={(newValue:any) => {
          setValue(newValue);
        }}
      />
            </div>
            <p>{car.price}</p>
            <p className="text-gray-500">{car.excludingFees}</p>
             
            <button className="w-full mt-2 p-2 bg-red-500 text-white rounded" onClick={handleBooking}>Book Now</button> 
        </div>
    );
};

export default CarCard;
