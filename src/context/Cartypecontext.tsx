
import { createContext, useContext, useState } from "react";


const CarContext = createContext({});


export const CarProvider = ({ children }:any) => {
  const [carType, setCarType] = useState(null);

  return (
    <CarContext.Provider value={{ carType, setCarType }}>
      {children}
    </CarContext.Provider>
  );
};


export const useCarContext = () => useContext(CarContext);
