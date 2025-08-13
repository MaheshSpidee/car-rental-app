import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CarCard from "../components/CarCard";
import Filterscard from "../components/Filter";
import CarSearchForm from "../components/CarSearchForm";
import { getApiWithToken } from "../services/apiService";
import { useCarFilter1 } from "../context/CarFilterContext1";

interface Car {
  id: number;
  name: string;
  type: string;
  location: string;
  from: string;
  to: string;
}

const Cars = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { filters, handleChange, handleFindCarsClick } = useCarFilter1();

  const [carData, setCarData] = useState<Car[]>([]);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false); // false by default for overlay

  useEffect(() => {
    const getCarData = async () => {
      try {
        const response = await getApiWithToken(
          `/cars/car?page=${page}&limit=${limit}&from=${filters.from}&to=${filters.to}&type=${filters.type}&location=${filters.location}`
        );
        if (response.code === 200 && response.data) {
          setCarData(response.data);
        } else {
          setCarData([]);
        }
      } catch (error) {
        console.error("🚀 ~ API Error:", error);
        setCarData([]);
      }
    };

    getCarData();
  }, [page, limit, filters]);

  const toggleFilters = () => {
    setIsFiltersVisible(!isFiltersVisible);
  };

  return (
    <>
      {/* Overlay and sliding filter panel on mobile */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out ${
          isFiltersVisible ? "opacity-100 visible" : "opacity-0 invisible"
        } lg:hidden`}
        onClick={toggleFilters}
      ></div>
  
      {/* Main layout container */}
      <div className="flex flex-col lg:flex-row mt-0">
        {/* Sidebar / Filters Panel */}
        <div
          className={`fixed top-0 left-0 h-full w-3/4 max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out
          ${isFiltersVisible ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0 lg:w-1/4 lg:p-4 lg:block border-r border-gray-300`}
        >
          <button
            className="p-4 text-xl lg:hidden bg-white shadow rounded mb-2"
            onClick={toggleFilters}
            aria-label="Close Filters"
          >
            &times;
          </button>
          <Filterscard isVisible={isFiltersVisible} />
        </div>
  
        {/* Main content (Search + Cars) */}
        <div className="w-full lg:w-3/4 p-4">
          <button
            className="p-4 text-xl lg:hidden fixed top-15 left-1 z-30 bg-white shadow rounded"
            onClick={toggleFilters}
            aria-label="Open Filters"
          >
            &#9776;
          </button>
  
          <div className="mb-2">
            <CarSearchForm
              filters={filters}
              handleChange={handleChange}
              handleFindCarsClick={() => {
                handleFindCarsClick();
                navigate("/cars");
              }}
            />
          </div>
  
          {carData.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {carData.map((car: Car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center mt-4">
              No cars found with the applied filters.
            </p>
          )}
        </div>
      </div>
    </>
  );
  
};

export default Cars;
