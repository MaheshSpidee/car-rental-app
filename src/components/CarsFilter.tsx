import { useNavigate } from "react-router-dom";
import CarSearchForm from "./CarSearchForm";
import { useCarFilter1 } from "../context/CarFilterContext1";

function CarsFilter() {
  const navigate = useNavigate();
  const { filters, handleChange, handleFindCarsClick } = useCarFilter1();

  // Define setLocation here
  const setLocation = (location: string) => {
    try {
      console.log("setLocation called with:", location); // Debug log
      if (!location) {
        throw new Error("Location cannot be empty.");
      }
      // Assuming you have a setter for filters that updates the location
      handleChange({
        target: { name: "location", value: location },
      });
    } catch (error) {
      console.error("Error setting location:", error);
    }
  };

  // Debug log to check if filters are updating correctly
  console.log("Filters in parent:", filters);

  return (
    <div
      className="relative flex flex-col justify-center items-center text-white h-[550px] sm:h-[400px] md:h-[600px]"
      style={{
        backgroundImage: "url('assets/bentley-background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 p-8 rounded-lg text-center">
        <h2 className="text-sm font-light sm:text-lg md:text-xl text-white">BOOK ANY CAR AT LOWER PRICE</h2>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">CAR RENTALS</h1>

        <CarSearchForm
          filters={filters}
          handleChange={handleChange}
          handleFindCarsClick={() => {
            handleFindCarsClick();
            // navigate("/cars");
          }}
          setLocation={setLocation}  // Pass the setLocation function
        />
      </div>
    </div>
  );
}

export default CarsFilter;
