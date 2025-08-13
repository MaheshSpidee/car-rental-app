import React, { useEffect, useState } from "react";
import GooglePlacesAutocomplete, {
  geocodeByPlaceId,
} from "react-google-places-autocomplete";
import { components } from "react-select";
import { useCarTypesContext } from "../context/CarTypesContext";

interface CarSearchFormProps {
  filters: {
    type: string;
    from: string;
    to: string;
    location: string;
  };
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
  handleFindCarsClick: () => void;
  setLocation?: (location: string) => void;
}

const CarSearchForm: React.FC<CarSearchFormProps> = ({
  filters,
  handleChange,
  handleFindCarsClick,
  setLocation,
}) => {
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const { carTypes }: any = useCarTypesContext();

  useEffect(() => {
    if (
      filters.location &&
      (!selectedPlace || selectedPlace.label !== filters.location)
    ) {
      setSelectedPlace({
        label: filters.location,
        value: { description: filters.location },
      });
    }
  }, [filters.location]);

  // Log selectedPlace when it changes
  useEffect(() => {
    console.log("selectedPlace has changed:", selectedPlace);
  }, [selectedPlace]);

  const handleSelect = async (place: any) => {
    console.log("Place selected:", place); // Debug log
    setSelectedPlace(place); // Needed for keeping Autocomplete display correct

    if (place?.value?.place_id) {
      try {
        const results = await geocodeByPlaceId(place.value.place_id);
        const formattedAddress = results[0]?.formatted_address;
        if (formattedAddress) {
          console.log("Formatted address:", formattedAddress); // Debug log
          
          if (formattedAddress && setLocation) {
            setLocation(formattedAddress);
          }
        }
      } catch (error) {
        console.error("Error geocoding the place:", error);
      }
    }
  };

  const formatDateTimeLocal = (dateString: string | Date) => {
    const date = new Date(dateString);
    const pad = (n: number) => n.toString().padStart(2, "0");

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  };

  const CustomSingleValue = (props: any) => {
    return (
      <components.SingleValue {...props}>
        <div
          title={props.data.label}
          style={{
            width: "100%",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {props.data.label}
        </div>
      </components.SingleValue>
    );
  };

  // Custom Option component with tooltip
  const CustomOption = (props: any) => {
    return (
      <components.Option {...props}>
        <div
          title={props.data.label}
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {props.data.label}
        </div>
      </components.Option>
    );
  };

  return (
    <div className="mt-8 bg-white p-6 rounded-lg shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-end">
      {/* Pick-up Location with Google Places Autocomplete */}
      <div className="flex-2 w-full md:w-[206px]">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Pick-up Location
        </label>
        <GooglePlacesAutocomplete
          selectProps={{
            value: selectedPlace,
            onChange: handleSelect,
            placeholder: "Enter a location",
            isClearable: true,
            styles: {
              control: (provided) => ({
                ...provided,
                borderColor: "#2563eb",
                boxShadow: "none",
                "&:hover": { borderColor: "#1d4ed8" },
                minHeight: "40px",
              }),
              option: (provided, state) => ({
                ...provided,
                backgroundColor: state.isFocused ? "#2563eb" : "#fff",
                color: state.isFocused ? "#fff" : "#000",
                fontWeight: state.isFocused ? "bold" : "normal",
                padding: 10,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }),
              singleValue: (provided) => ({
                ...provided,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                maxWidth: "100%",
              }),
            },
            components: {
              SingleValue: CustomSingleValue,
              Option: CustomOption,
            },
          }}
        />
      </div>

      {/* Available From */}
      <div className="w-full">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Available From
        </label>
        <input
          type="datetime-local"
          name="from"
          value={formatDateTimeLocal(filters.from)}
          onChange={handleChange}
          className="text-red-500 w-full p-2 border rounded"
        />
      </div>

      {/* Available To */}
      <div className="w-full">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Available To
        </label>
        <input
          type="datetime-local"
          name="to"
          value={formatDateTimeLocal(filters.to)}
          onChange={handleChange}
          className="text-red-500 w-full p-2 border rounded"
        />
      </div>

      {/* Car Type */}
      <div className="flex-1">
        <label className="block text-gray-700 text-sm font-bold mb-2">
          Car Type
        </label>
        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className="w-full p-2 border rounded text-gray-700"
        >
          <option value="">Select Car Type</option>
          {carTypes != null && carTypes.length > 0 ? (
            carTypes.map((car: any) => (
              <option key={car.carId} value={car.carId}>
                {car.carType}
              </option>
            ))
          ) : (
            <option disabled>No Car Types Available</option>
          )}
        </select>
      </div>

      {/* Find a Car Button */}
      <div className="flex items-end">
        <button
          className="bg-red-400 hover:bg-red-500 text-white p-2 rounded font-bold px-6"
          onClick={handleFindCarsClick}
        >
          Find a Car
        </button>
      </div>
    </div>
  );
};

export default CarSearchForm;
