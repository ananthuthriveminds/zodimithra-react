import { MapPin } from "lucide-react";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

interface LocationType {
  display_name: string;
  lat: string;
  lon: string;
}

interface FormLocationProps {
  title: string;
  placeHolder: string;
  setValue: (value: LocationType) => void;
}

const FormLocation = ({ title, placeHolder, setValue }: FormLocationProps) => {
  const { t } = useTranslation();
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef<any>(null);

  const fetchSuggestions = async (query: string) => {
    if (!query || query.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`,
      );
      const results = await res.json();
      if (results.length === 0) {
        toast.error(t("tools.kundliMatch.locationError"), {
          toastId: "location-not-found",
        });
      }
      setSuggestions(results);
    } catch (e) {
      console.error("Failed to fetch location suggestions", e);
    }
  };

  const handleLocationChange = (val: string) => {
    setShowSuggestions(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(val), 500);
  };

  return (
    <div className="pb-3 relative">
      <p className="text-xs text-[#0A0A0A] font-light pb-1">{title}</p>
      <div className="bg-[#ECECEC80] flex items-center gap-2 border border-[#ececec] rounded-2xl p-4">
        <MapPin size={16} className="text-[#2D126B] shrink-0" />
        <input
          className="text-[#0A0A0A] text-xs outline-none placeholder:text-xs placeholder:text-[#757575]"
          placeholder={placeHolder}
          onChange={(e) => handleLocationChange(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
        />
      </div>
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-18.75 left-0 w-full bg-white border border-[#EFE5D5] rounded-xl shadow-lg z-50 overflow-hidden max-h-32 overflow-y-auto">
          {suggestions.map((item, index) => (
            <div
              key={index}
              className="px-4 py-3 hover:bg-[#FDFBF7] cursor-pointer text-sm text-text-primary border-b border-[#EFE5D5] last:border-0"
              onClick={() => {
                setValue({
                  display_name: item.display_name,
                  lat: item.lat,
                  lon: item.lon,
                });
                setShowSuggestions(false);
              }}
            >
              {item.display_name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FormLocation;
