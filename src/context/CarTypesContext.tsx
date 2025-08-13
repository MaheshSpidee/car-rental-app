
import { createContext, useContext, useState } from "react";


const CarTypesContext = createContext({});


export const CarTypesProvider = ({ children }:any) => {
  const [carTypes, setCarTypes] = useState(null);

  return (
    <CarTypesContext.Provider value={{ carTypes, setCarTypes }}>
      {children}
    </CarTypesContext.Provider>
  );
};


export const useCarTypesContext = () => useContext(CarTypesContext);
