import FormCard from "@/components/forms/FormCard";
import FormDatePicker from "@/components/forms/FormDatePicker";
import FormGender from "@/components/forms/FormGender";
import FormLocation from "@/components/forms/FormLocation";
import FormSubmitButton from "@/components/forms/FormSubmitButton";
import FormTimePicker from "@/components/forms/FormTimePicker";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export interface MangalDoshFormData {
  date: string;
  time: string;
  locationLat: string;
  locationLon: string;
  gender: "male" | "female";
}

interface Props {
  onSubmit: (data: MangalDoshFormData) => void;
  isLoading: boolean;
  errorMsg?: string;
}

export default function MangalDoshForm({
  onSubmit,
  isLoading,
  errorMsg,
}: Props) {
  const { t } = useTranslation();
  const [gender, setGender] = useState<"male" | "female">("male");

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [location, setLocation] = useState<any>({
    display_name: "",
    lat: "",
    lon: "",
  });
  // {
  //     "datetime": "2021-04-12T15:03:00",
  //     "latitude": 9.9837257,
  //     "longitude": 76.2740001,
  //     "timezone": "+05:30"
  // }

  const handleSubmit = () => {
    if (
      birthDate === "" ||
      birthTime === "" ||
      location.display_name === "" ||
      location.lat === "" ||
      location.lon === ""
    )
      return;

    onSubmit({
      date: birthDate,
      time: birthTime,
      locationLat: location.lat,
      locationLon: location.lon,
      gender,
    });
  };

  return (
    <div className="flex flex-col gap-3 pb-10">

      {errorMsg && (
        <div className="bg-red-50 text-red-500 text-[13px] p-3 rounded-xl border border-red-100">
          {errorMsg}
        </div>
      )}

      {/* Info card */}
      {/* <div className=" rounded-[22px] mx-4 px-5 py-4 bg-linear-to-r from-[#D1197E] to-[#2D126B]">
        <p className="text-sm pb-2 text-center font-semibold text-white">
          {t("tools.mangalDosh.whatIsTitle")}
        </p>
        <p className="text-xs text-center text-white leading-relaxed">
          {t("tools.mangalDosh.whatIsDesc")}
        </p>
      </div> */}
      
      <FormCard>
        <FormDatePicker
          open={calendarOpen}
          setOpen={setCalendarOpen}
          title={t("tools.mangalDosh.dateOfBirth")}
          placeHolder="Select date"
          value={birthDate}
          setValue={setBirthDate}
        />
        <FormTimePicker
          open={timePickerOpen}
          setOpen={setTimePickerOpen}
          title={t("tools.mangalDosh.timeOfBirth")}
          placeHolder="--:--"
          value={birthTime}
          setValue={setBirthTime}
        />
        <FormLocation
          title={t("tools.mangalDosh.placeOfBirth")}
          placeHolder="Select location"
          setValue={setLocation}
        />
        <FormGender title="Gender" value={gender} setValue={setGender} />
      </FormCard>
      <div className="mx-4">
        <FormSubmitButton
          title={t("tools.mangalDosh.check")}
          handleSubmit={handleSubmit}
          disabled={isLoading}
        />
      </div>
    </div>
  );
}
