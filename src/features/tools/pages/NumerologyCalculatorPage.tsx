import { useState, useEffect } from "react";
import { CalendarIcon, ChevronLeft, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNativeApp } from "@/context/NativeAppContext";
import { useCalculateNumerologyMutation } from "@/store/tools/api/tools-api";
import type { NumerologyCalculateResponse } from "@/store/tools/api/tools-api";
import NumerologyInputForm from "../components/numerology-calculator/NumerologyInputForm";
import NumerologyResultCard from "../components/numerology-calculator/NumerologyResultCard";
import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from "react-i18next";
import FormCard from "@/components/forms/FormCard";
import FormTitle from "@/components/forms/FormTitle";
import FormInput from "@/components/forms/FormInput";
import FormDatePicker from "@/components/forms/FormDatePicker";
import FormTimePicker from "@/components/forms/FormTimePicker";
import FormSubmitButton from "@/components/forms/FormSubmitButton";

export default function NumerologyCalculatorPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { statusBarHeight, isNativeApp } = useNativeApp();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [birthTime, setBirthTime] = useState("");
  const [calculateNumerology, { isLoading }] = useCalculateNumerologyMutation();
  const [result, setResult] = useState<
    NumerologyCalculateResponse["data"] | null
  >(null);

  const handleCalculate = async () => {
    if (name === "" || birthDate === "" || birthTime === "") return;
    try {
      const res = await calculateNumerology({
        name: name,
        dob: birthDate,
        time: birthTime,
      }).unwrap();
      setResult(res.data);
    } catch (error) {
      console.error("Numerology calculation failed:", error);
    }
  };

  const formattedDate = new Date(birthDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const formattedTime = new Date(`${birthDate}T${birthTime}`).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });


  return (
    <div
      className="flex flex-col min-h-screen pb-10"
      style={{ paddingTop: isNativeApp ? statusBarHeight + 70 : 80 }}
    >
      <AppBar
        title={t("numerology.title")}
        subtitle={t("numerology.title2")}
        showBackButton={true}
        backTo="/"
      />

      <div className="flex flex-col font-body gap-3 mt-2">
        {result ? (
          <>
            <FormCard>
              <FormTitle title="Personal Details" />

              <div className="w-full mb-3 text-xs text-[#0A0A0A] flex items-center gap-2 bg-[#ECECEC80] border border-[#ececec] rounded-2xl px-4 py-4">
                {name}
              </div>
              <div className="w-full mb-3 flex items-center gap-2 bg-[#ECECEC80] border border-[#ececec] rounded-2xl px-4 py-4">
                <CalendarIcon
                  size={16}
                  className="text-[#2D126B] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="text-xs text-[#0A0A0A]">{formattedDate}</span>
              </div>
              <div className="w-full mb-3 flex items-center gap-2 bg-[#ECECEC80] border border-[#ececec] rounded-2xl px-4 py-4">
                <Clock
                  size={16}
                  className="text-[#2D126B] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="text-xs text-[#0A0A0A]">{formattedTime}</span>
              </div>
            </FormCard>
            <div className="px-5 flex flex-col gap-2 mt-1 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <NumerologyResultCard
                cardType="lifePath"
                result={result.life_path}
                numberColor="#C8912E"
              />
              <NumerologyResultCard
                cardType="birthday"
                result={result.birthday}
                numberColor="#D49E6A"
              />
              <NumerologyResultCard
                cardType="personality"
                result={result.personality}
                numberColor="#C8912E"
              />
            </div>
          </>
        ) : (
          <>
            <FormCard>
              <FormTitle title="Personal Details" />
              <FormInput
                title="Full Name"
                placeHolder="Enter name"
                value={name}
                setValue={setName}
              />
              <FormDatePicker
                open={calendarOpen}
                setOpen={setCalendarOpen}
                title="Date of Birth"
                placeHolder="Select date"
                value={birthDate}
                setValue={setBirthDate}
              />
              <FormTimePicker
                open={timePickerOpen}
                setOpen={setTimePickerOpen}
                title="Time of Birth"
                placeHolder="--:--"
                value={birthTime}
                setValue={setBirthTime}
              />
            </FormCard>
            <div className="px-4 pt-2">
              <FormSubmitButton
                title="Calculate"
                handleSubmit={handleCalculate}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
