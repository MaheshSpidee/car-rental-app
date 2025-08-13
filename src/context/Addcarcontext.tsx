import { createContext, useContext, useState } from "react";

interface CarData {
  make: string;
  model: string;
  year: string;
  color: string;
  type: string;
  transmission: string;
  fuelType: string;
  fuelEfficiency: string;
  seats: string;
  doors: string;
  pricePerDay: string;
  available: string;
  gears: string;
  location: string;
  insuranceInfo: string;
  mileageLimit: string;
  additionalFeatures: string[];
  status: string;
  additionalNotes: string;
  description: string;
  imageUrls: string[];
  engineCapacity: string;
  maintenanceHistory: string[];
  ageRestrictions: string;
  damageRecords: string[];
  licensePlate: string;
  carRegistrationNumber: string;
  environmentalFeatures: string;
  paymentIntegration: boolean;
  termsAndConditions: string;
  emergencyContact: string;
  discounts: string[];
  bookingHistory: string[];
  reviews: string[];
  ratings: string[];
  from: string;
  to: string;
}

interface AddCarContextType {
  carType: string | null;
  setCarType: React.Dispatch<React.SetStateAction<string | null>>;
  formData: CarData;
  setFormData: React.Dispatch<React.SetStateAction<CarData>>;
  selectedImages: File[];
  setSelectedImages: React.Dispatch<React.SetStateAction<File[]>>;
  mainImage: string | null;
  setMainImage: React.Dispatch<React.SetStateAction<string | null>>;
}

const AddcarContext = createContext<AddCarContextType>({} as AddCarContextType);

export const AddCarProvider = ({ children }: any) => {
  const [carType, setCarType] = useState<string | null>(null);
  const [formData, setFormData] = useState<CarData>({
    make: "",
    model: "",
    year: "",
    color: "",
    type: "",
    transmission: "",
    fuelType: "",
    fuelEfficiency: "",
    seats: "",
    doors: "",
    pricePerDay: "",
    available: "",
    gears: "",
    location: "",
    insuranceInfo: "",
    mileageLimit: "",
    additionalFeatures: [],
    status: "",
    additionalNotes: "",
    description: "",
    imageUrls: [],
    engineCapacity: "",
    maintenanceHistory: [],
    ageRestrictions: "",
    damageRecords: [],
    licensePlate: "",
    carRegistrationNumber: "",
    environmentalFeatures: "",
    paymentIntegration: false,
    termsAndConditions: "",
    emergencyContact: "",
    discounts: [],
    bookingHistory: [],
    reviews: [],
    ratings: [],
    from: "",
    to: "",
  });
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [mainImage, setMainImage] = useState<string | null>(null);

  return (
    <AddcarContext.Provider
      value={{ carType, setCarType, formData, setFormData, selectedImages, setSelectedImages, mainImage, setMainImage }}
    >
      {children}
    </AddcarContext.Provider>
  );
};

export const useCarContext = () => useContext(AddcarContext);
