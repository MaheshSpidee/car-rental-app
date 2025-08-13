import  { useState } from 'react';
import { TextField, Button, MenuItem, Checkbox, FormControlLabel } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';



interface CarData {
    make: string;
    model: string;
    year: number;
    color: string;
    type: string;
    transmission: string;
    fuelType: string;
    fuelEfficiency: number;
    seats: number;
    doors: number;
    pricePerDay: number;
    description: string;
    imageUrls: string[];
    location: string;
    insuranceInfo: string;
    mileageLimit: number;
    additionalFeatures: string[];
    availabilitySchedule: string;
    ageRestrictions: string;
    licensePlate: string;
    carRegistrationNumber: string;
    environmentalFeatures: string;
    termsAndConditions: string;
    emergencyContact: string;
    available: boolean;
    paymentIntegration: boolean;
  }

const CreateCar = () => {
  const [carData, setCarData] = useState<CarData>({
    make: '',
    model: '',
    year: 0,
    color: '',
    type: '',
    transmission: '',
    fuelType: '',
    fuelEfficiency: 0,
    seats: 0,
    doors: 0,
    pricePerDay: 0,
    description: '',
    imageUrls: [],
    location: '',
    insuranceInfo: '',
    mileageLimit: 0,
    additionalFeatures: [],
    availabilitySchedule: '',
    ageRestrictions: '',
    licensePlate: '',
    carRegistrationNumber: '',
    environmentalFeatures: '',
    termsAndConditions: '',
    emergencyContact: '',
    available: false,
    paymentIntegration: false
  });

  const handleInputChange = (e:any) => {
    const { name, value } = e.target;
    setCarData({ ...carData, [name]: value });
  };

  const handleCheckboxChange = (e:any) => {
    const { name, checked } = e.target;
    setCarData({ ...carData, [name]: checked });
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    // Submit carData to the backend API
    console.log('Car data submitted:', carData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6">Add New Car</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Car Details */}
        <TextField label="Make" name="make" value={carData.make} onChange={handleInputChange} required fullWidth />
        <TextField label="Model" name="model" value={carData.model} onChange={handleInputChange} required fullWidth />
        <TextField label="Year" name="year" type="number" value={carData.year} onChange={handleInputChange} required fullWidth />
        <TextField label="Color" name="color" value={carData.color} onChange={handleInputChange} fullWidth />
        <TextField label="Type" name="type" value={carData.type} onChange={handleInputChange} select fullWidth>
          <MenuItem value="Sedan">Sedan</MenuItem>
          <MenuItem value="SUV">SUV</MenuItem>
          <MenuItem value="Truck">Truck</MenuItem>
        </TextField>

        {/* Transmission and Fuel */}
        <TextField label="Transmission" name="transmission" value={carData.transmission} onChange={handleInputChange} select fullWidth>
          <MenuItem value="Automatic">Automatic</MenuItem>
          <MenuItem value="Manual">Manual</MenuItem>
        </TextField>
        <TextField label="Fuel Type" name="fuelType" value={carData.fuelType} onChange={handleInputChange} select fullWidth>
          <MenuItem value="Gasoline">Gasoline</MenuItem>
          <MenuItem value="Diesel">Diesel</MenuItem>
          <MenuItem value="Electric">Electric</MenuItem>
        </TextField>

        {/* Car Efficiency */}
        <TextField label="Fuel Efficiency (MPG)" name="fuelEfficiency" type="number" value={carData.fuelEfficiency} onChange={handleInputChange} fullWidth />
        <TextField label="Seats" name="seats" type="number" value={carData.seats} onChange={handleInputChange} fullWidth />
        <TextField label="Doors" name="doors" type="number" value={carData.doors} onChange={handleInputChange} fullWidth />

        {/* Price and Location */}
        <TextField label="Price Per Day ($)" name="pricePerDay" type="number" value={carData.pricePerDay} onChange={handleInputChange} fullWidth />
        <TextField label="Location" name="location" value={carData.location} onChange={handleInputChange} fullWidth />

        {/* Description */}
        <TextField label="Description" name="description" value={carData.description} onChange={handleInputChange} multiline rows={4} fullWidth />

        {/* Image URLs */}
        <TextField
          label="Image URLs (comma-separated)"
          name="imageUrls"
          value={carData.imageUrls}
          onChange={(e) => setCarData({ ...carData, imageUrls: e.target.value.split(',') })}
          fullWidth
        />

        {/* Additional Fields */}
        <TextField label="Mileage Limit" name="mileageLimit" type="number" value={carData.mileageLimit} onChange={handleInputChange} fullWidth />
        <TextField label="Insurance Info" name="insuranceInfo" value={carData.insuranceInfo} onChange={handleInputChange} fullWidth />
        <TextField label="Additional Features (comma-separated)" name="additionalFeatures" value={carData.additionalFeatures} onChange={(e) => setCarData({ ...carData, additionalFeatures: e.target.value.split(',') })} fullWidth />
        <TextField label="Availability Schedule" name="availabilitySchedule" value={carData.availabilitySchedule} onChange={handleInputChange} fullWidth />
        <TextField label="Age Restrictions" name="ageRestrictions" value={carData.ageRestrictions} onChange={handleInputChange} fullWidth />
        <TextField label="License Plate" name="licensePlate" value={carData.licensePlate} onChange={handleInputChange} fullWidth />
        <TextField label="Car Registration Number" name="carRegistrationNumber" value={carData.carRegistrationNumber} onChange={handleInputChange} fullWidth />
        <TextField label="Environmental Features" name="environmentalFeatures" value={carData.environmentalFeatures} onChange={handleInputChange} fullWidth />
        <TextField label="Terms and Conditions" name="termsAndConditions" value={carData.termsAndConditions} onChange={handleInputChange} fullWidth />
        <TextField label="Emergency Contact" name="emergencyContact" value={carData.emergencyContact} onChange={handleInputChange} fullWidth />

        {/* Checkboxes */}
        <FormControlLabel
          control={<Checkbox checked={carData.available} onChange={handleCheckboxChange} name="available" />}
          label="Available for Rent"
        />
        <FormControlLabel
          control={<Checkbox checked={carData.paymentIntegration} onChange={handleCheckboxChange} name="paymentIntegration" />}
          label="Payment Integration Enabled"
        />

        {/* Submit Button */}
        <div className="col-span-2 flex justify-end">
          <Button variant="contained" color="primary" type="submit" endIcon={<ArrowForwardIosIcon />}>
            Add Car
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateCar;
