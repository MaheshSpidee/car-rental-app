import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { getApiWithToken } from "../../src/services/apiService";
import { useCarContext } from "../context/Cartypecontext";
import { useCarTypesContext } from "../context/CarTypesContext";

const CarTypes = () => {
  const [carData, setCarData] = useState([]);

  const { setCarType, carType }: any = useCarContext();
  const { setCarTypes, carTypes }: any = useCarTypesContext();

  useEffect(() => {
    const getCarTypes = async () => {
      try {
        const response = await getApiWithToken("/utils/car-types");
        if (response.code === 200 && response.data) {
          setCarData(response.data);
          setCarTypes(response.data);
        } else {
          // handle error
        }
      } catch (error) {
        console.error("🚀 ~ API Error:", error);
      }
    };

    getCarTypes();
  }, []);

  const handleCarId = (carId: string) => {
    setCarType(carId);
    console.log("Selected Car Type:", carId);
    setTimeout(() => {
      console.log("Updated car type inside timeout:", carType);
    }, 100);
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 py-12 px-4 sm:px-8">
      <h2 className="text-gray-500 text-lg mb-2 font-bold">Select Car Types</h2>
      <h1 className="text-red-500 text-2xl sm:text-3xl font-bold mb-6 text-center">
        We're Offering Popular Car Models
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full max-w-screen-xl mx-auto">
        {carData.map((car) => (
          <NavLink
            to={"/cars"}
            key={car.carId}
            onClick={() => handleCarId(car.carType)}
            className="relative w-full bg-white rounded-lg overflow-hidden"
          >
            <button className="w-full h-full relative">
              <div className="relative w-full h-0" style={{ paddingBottom: "56.25%" }}>
                <img
                  src={car?.imgSrc}
                  alt={`${car?.carType} car`}
                  className="absolute top-0 left-0 w-full h-full object-cover rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                <span className="text-white text-lg font-semibold">{car?.carType}</span>
              </div>
            </button>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default CarTypes;
