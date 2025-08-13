import React, { createContext, useContext, useState } from "react";

// Define the types for our context
interface CarsFilterContextType {
  location: string;
  setLocation: (location: string) => void;
  carType: string;
  setCarType: (carType: string) => void;
  startDate: Date | null;
  setStartDate: (date: Date | null) => void;
  endDate: Date | null;
  setEndDate: (date: Date | null) => void;
}

// Create the context
const CarsFilterContext = createContext<CarsFilterContextType | undefined>(undefined);

// Create the provider component
export const CarsFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState<string>("");
  const [carType, setCarType] = useState<string>("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  return (
    <CarsFilterContext.Provider value={{ location, setLocation, carType, setCarType, startDate, setStartDate, endDate, setEndDate }}>
      {children}
    </CarsFilterContext.Provider>
  );
};

// Custom hook to use the context
export const useCarsFilter = () => {
  const context = useContext(CarsFilterContext);
  if (!context) {
    throw new Error("useCarsFilter must be used within a CarsFilterProvider");
  }
  return context;
};
