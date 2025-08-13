import React, { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

interface CarFilters {
  type: string;
  from: string;
  to: string;
  location: string;
}

interface CarFilterContextType {
  filters: CarFilters;
  setFilters: React.Dispatch<React.SetStateAction<CarFilters>>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleFindCarsClick: () => void;
}

const CarFilterContext1 = createContext<CarFilterContextType | undefined>(undefined);

export const CarFilterProvider1: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<CarFilters>({
    type: "",
    from: "",
    to: "",
    location: "",
  });

  const navigate = useNavigate();
  const formatDate = (date: string) => new Date(date).toISOString();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFindCarsClick = () => {
    console.log("Filters:", filters); // Debug log
    
    if (!filters.type || !filters.from || !filters.to || !filters.location) {
      toast.error("Please fill all fields.");
      return;
    }

    setFilters((prevFilters) => ({
      ...prevFilters,
      from: formatDate(prevFilters.from),
      to: formatDate(prevFilters.to),
    }));
    navigate("/cars");
  };

  return (
    <CarFilterContext1.Provider value={{ filters, setFilters, handleChange, handleFindCarsClick }}>
      {children}
    </CarFilterContext1.Provider>
  );
};

export const useCarFilter1 = () => {
  const context = useContext(CarFilterContext1);
  if (!context) {
    throw new Error("useCarFilter must be used within a CarFilterProvider");
  }
  return context;
};
