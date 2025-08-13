import React, { useState } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import GooglePlacesAutocomplete, { geocodeByPlaceId } from "react-google-places-autocomplete";
import config from "../config";

const mapContainerStyle = {
  width: "100%",
  height: "400px",
};

// Default location: Nampally
const defaultCenter = {
  lat: 17.3930,
  lng: 78.4703,
};

const AutocompleteSearch: React.FC = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: config.googlePlacesApiKey,
    libraries: ["places"],
  });

  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(defaultCenter);

  // Handle selecting a place from Autocomplete
  const handleSelect = async (place: any) => {
    if (place?.value?.place_id) {
      try {
        const results = await geocodeByPlaceId(place.value.place_id);
        const location = results[0]?.geometry?.location;
        if (location) {
          setSelectedLocation({ lat: location.lat(), lng: location.lng() });
        } else {
          alert("No location found.");
        }
      } catch (error) {
        alert("Error fetching location: " + error.message);
      }
    } else {
      alert("Invalid place selected.");
    }
  };

  // Handle right-click on the map
  const handleMapRightClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      setSelectedLocation({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    }
  };

  // Get user's current location
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSelectedLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              alert("User denied the request for Geolocation.");
              break;
            case error.POSITION_UNAVAILABLE:
              alert("Location information is unavailable.");
              break;
            case error.TIMEOUT:
              alert("The request to get user location timed out.");
              break;
            case error.UNKNOWN_ERROR:
              alert("An unknown error occurred.");
              break;
            default:
              alert("Error getting location: " + error.message);
          }
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  // Copy coordinates to clipboard
  const copyToClipboard = () => {
    if (selectedLocation) {
      const text = `Latitude: ${selectedLocation.lat}, Longitude: ${selectedLocation.lng}`;
      navigator.clipboard.writeText(text).then(() => {
        alert("Coordinates copied to clipboard!");
      }).catch(() => {
        alert("Failed to copy coordinates.");
      });
    }
  };

  if (loadError) return <p>Error loading maps</p>;

  if (!isLoaded) return (
    <div className="flex justify-center items-center">
      <div className="animate-spin border-t-4 border-blue-500 border-solid rounded-full w-16 h-16"></div>
    </div>
  );

  const zoomLevel = selectedLocation ? 14 : 10; // Default zoom if no location is selected

  return (
    <div className="flex flex-col items-center p-4">
      <div className="w-full max-w-md bg-white p-4 shadow-lg rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Autocomplete Search</h2>
        <GooglePlacesAutocomplete
          selectProps={{
            onChange: handleSelect,
            placeholder: "Enter a location",
          }}
        />
      </div>

      {/* "Know Your Location" Button */}
      <button
        onClick={handleGetLocation}
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
      >
        Know Your Location
      </button>

      {/* Display Coordinates */}
      {selectedLocation && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg text-center">
          <p><strong>Latitude:</strong> {selectedLocation.lat}</p>
          <p><strong>Longitude:</strong> {selectedLocation.lng}</p>
          <button
            onClick={copyToClipboard}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Copy Coordinates
          </button>
        </div>
      )}

      {/* Google Map with Right Click Event */}
      <div className="w-full max-w-2xl mt-4">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={selectedLocation || defaultCenter}
          zoom={zoomLevel}
          onRightClick={handleMapRightClick} // Right-click to select location
        >
          {selectedLocation && <Marker position={selectedLocation} />}
        </GoogleMap>
      </div>
    </div>
  );
};

export default AutocompleteSearch;