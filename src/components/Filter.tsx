import {
  faCar,
  faStar,
  faMapMarkerAlt,
  faCogs,
  faCog,
  faGasPump,
  faChargingStation,
  faHome,
  faPlane,
  faCarSide,
  faTruckPickup,
  faCarRear,
  faTruckMonster,
} from "@fortawesome/free-solid-svg-icons";
import FilterButton from "./FilterButton";
import { useCarContext } from "../context/Cartypecontext";
import { useCarTypesContext } from "../context/CarTypesContext";
import { useEffect, useState } from "react";

interface FilterscardProps {
  isVisible: boolean;
}

const Filterscard = ({ isVisible }: FilterscardProps) => {
  const { carType }: any = useCarContext();
  const [activeFilters, setActiveFilters] = useState<{ [key: string]: string | null }>({
    carType: carType,
  });

  const { carTypes }: any = useCarTypesContext();

  const carIcons: any = {
    Sedan: faCar,
    Hatchback: faCarSide,
    SUV: faTruckPickup,
    Convertible: faCarRear,
    Jeep: faTruckMonster,
  };

  useEffect(() => {
    setActiveFilters((prev) => ({ ...prev, carType }));
  }, [carType]);

  const handleFilterClick = (category: string, label: string) => {
    setActiveFilters((prev: any) => ({
      ...prev,
      [category]: prev[category] === label ? null : label,
    }));
  };

  return (
    <div className={`${isVisible ? "block" : "hidden"} lg:block bg-white`}>
      <h2 className="text-xl font-bold mb-4">Filters</h2>

      {/* Car Type */}
      <div>
        <h2 className="text-lg font-semibold mb-2">Car type</h2>
        <div className="flex flex-wrap gap-2">
          {carTypes?.length > 0 ? (
            carTypes.map(({ carType }: any) => (
              <FilterButton
                key={carType}
                icon={carIcons[carType]}
                label={carType}
                isActive={activeFilters["carType"] === carType}
                onClick={() => handleFilterClick("carType", carType)}
              />
            ))
          ) : (
            <p>No car types available.</p>
          )}
        </div>
      </div>

      {/* Sort by */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Sort by</h2>
        <div className="flex space-x-2">
          {[
            { icon: faCar, label: "Relevance" },
            { icon: faStar, label: "Ratings" },
            { icon: faMapMarkerAlt, label: "Distance" },
          ].map(({ icon, label }) => (
            <FilterButton
              key={label}
              icon={icon}
              label={label}
              isActive={activeFilters["sortBy"] === label}
              onClick={() => handleFilterClick("sortBy", label)}
            />
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Transmission</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { icon: faCogs, label: "Manual" },
            { icon: faCog, label: "Automatic" },
          ].map(({ icon, label }) => (
            <FilterButton
              key={label}
              icon={icon}
              label={label}
              isActive={activeFilters["transmission"] === label}
              onClick={() => handleFilterClick("transmission", label)}
            />
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Fuel Type</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { icon: faGasPump, label: "Petrol" },
            { icon: faGasPump, label: "Diesel" },
            { icon: faChargingStation, label: "EV Charge" },
          ].map(({ icon, label }) => (
            <FilterButton
              key={label}
              icon={icon}
              label={label}
              isActive={activeFilters["fuelType"] === label}
              onClick={() => handleFilterClick("fuelType", label)}
            />
          ))}
        </div>
      </div>

      {/* Delivery Type */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold mb-2">Delivery Type</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { icon: faHome, label: "Home" },
            { icon: faPlane, label: "Airport" },
          ].map(({ icon, label }) => (
            <FilterButton
              key={label}
              icon={icon}
              label={label}
              isActive={activeFilters["deliveryType"] === label}
              onClick={() => handleFilterClick("deliveryType", label)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filterscard;
