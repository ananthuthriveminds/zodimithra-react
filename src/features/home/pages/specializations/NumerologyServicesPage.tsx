// import FormCard from "@/components/forms/FormCard";
// import FormDatePicker from "@/components/forms/FormDatePicker";
// import FormGender from "@/components/forms/FormGender";
// import FormInput from "@/components/forms/FormInput";
// import FormLocation from "@/components/forms/FormLocation";
// import FormSubmitButton from "@/components/forms/FormSubmitButton";
// import FormTimePicker from "@/components/forms/FormTimePicker";
// import FormTitle from "@/components/forms/FormTitle";
// import { useNativeApp } from "@/context/NativeAppContext";
// import AppBar from "@/features/shared/components/AppBar";
// import { useState } from "react";
// import { useTranslation } from "react-i18next";

// interface LocationType {
//   display_name: string;
//   lat: string;
//   lon: string;
// }

// const NumerologyServicesPage = () => {
//   const { t } = useTranslation();
//   const { statusBarHeight, isNativeApp } = useNativeApp();
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [timePickerOpen, setTimePickerOpen] = useState(false);
//   const [name, setName] = useState("");
//   const [birthDate, setBirthDate] = useState("");
//   const [birthTime, setBirthTime] = useState("");
//   const [gender, setGender] = useState<'male' | 'female'>("male");
//   const [location, setLocation] = useState<LocationType>({
//     display_name: "",
//     lat: "",
//     lon: "",
//   });

//   const handleClick = () => {
//     console.log(name, birthDate, birthDate, location);
//   };

//   return (
//     <div
//       className="min-h-screen pb-10"
//       style={{
//         paddingTop: isNativeApp ? statusBarHeight + 60 : 80,
//       }}
//     >
//       <AppBar
//         title={t("numerology.header")}
//         subtitle={t("numerology.subtitle")}
//         showBackButton
//       />
//       <FormCard>
//         <FormTitle title="Personal Details" />
//         <FormInput
//           title="Full Name"
//           placeHolder="Enter name"
//           value={name}
//           setValue={setName}
//         />
//         <FormDatePicker
//           open={calendarOpen}
//           setOpen={setCalendarOpen}
//           title="Date of Birth"
//           placeHolder="Select date"
//           value={birthDate}
//           setValue={setBirthDate}
//         />
//         <FormTimePicker
//           open={timePickerOpen}
//           setOpen={setTimePickerOpen}
//           title="Time of Birth"
//           placeHolder="--:--"
//           value={birthTime}
//           setValue={setBirthTime}
//         />
//         <FormLocation
//           title="Place of Birth"
//           placeHolder="Select location"
//           setValue={setLocation}
//         />
//         <FormGender title="Gender" value={gender} setValue={setGender} />
//       </FormCard>
//       <div className="px-4 pt-2">
//         <FormSubmitButton title="Calculate" disabled={true} handleSubmit={handleClick} />
//       </div>
//     </div>
//   );
// };

// export default NumerologyServicesPage;

import NumerologyGrid from "@/features/home/components/numerology/NumerologyGrid";
import AppBar from "@/features/shared/components/AppBar";
import { useGetNumerologiesQuery } from "@/store/numerology/api/numerology-api";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function NumerologyServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { t } = useTranslation();

  const { data: servicesResponse, isLoading } = useGetNumerologiesQuery({
    search: undefined,
  });

  const services = servicesResponse?.data ?? servicesResponse ?? [];
console.log(services)
  return (
    <div className="min-h-screen pb-10">
      {/* Header */}
        <AppBar
          title={t("numerology.header")}
          subtitle={t("numerology.subtitle")}
          showBackButton
        />

      {/* Main Content */}
      <main className="flex-1 animate-fade-in-up pt-20">

        <div className="px-5 mt-4">
          <div className="mb-20">
            <NumerologyGrid services={services} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}
