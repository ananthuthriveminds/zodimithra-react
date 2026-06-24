import type { RootState } from "@/store";
import React from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleLanguageChange: (code: string) => void;
}

const languages = [
  { code: "en", native: "English", sub: "Global · Universal" },
  { code: "hi", native: "हिन्दी", sub: "Hindi" },
  { code: "bn", native: "বাংলা", sub: "Bangla" },
  { code: "te", native: "తెలుగు", sub: "Telugu" },
  { code: "ml", native: "മലയാളം", sub: "Malayalam" },
  { code: "ta", native: "தமிழ்", sub: "Tamil" },
  { code: "gu", native: "ગુજરાતી", sub: "Gujarati" },
];

const CheckIcon = () => (
  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2D126B]">
    <svg className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 011.414-1.42l2.793 2.8 6.793-6.8a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  </div>
);

const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  onClose,
  handleLanguageChange,
}) => {
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.auth.user);

  if (!isOpen) return null;

  return (
    <div className="absolute z-100 inset-0 bg-[#310f17]/40 backdrop-blur-sm">
      <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/40">
        <div className="w-85 rounded-2xl bg-white p-4 shadow-xl">
          <div className="w-full flex justify-end pb-2">
            <p
              onClick={onClose}
              className="w-7 h-7 text-sm text-white font-semibold flex justify-center items-center bg-[#2D126B] rounded-full"
            >
              X
            </p>
          </div>
          {/* Header */}
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              {t("profile.selectLanguage")}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {t("profile.selectLanguageDescription")}
            </p>
          </div>

          {/* English Card */}
          <div
            onClick={() => {
              handleLanguageChange("en");
              onClose();
            }}
            className={`mb-4 flex cursor-pointer items-center justify-between rounded-xl border bg-white p-4 transition-all ${
              user?.app_language === "en"
                ? "border-[#2D126B]"
                : "border-[#EBE0D5]"
            }`}
          >
            <div className="flex items-center font-header gap-3">
              <h1 className="text-3xl font-header font-bold text-[#0A0A0A]">A</h1>
              <div>
                <div className="text-lg font-medium text-[#0A0A0A]">English</div>
                <div className="text-xs text-[#0A0A0A]/50">Global · Universal</div>
              </div>
            </div>

            {user?.app_language === "en" && <CheckIcon />}
          </div>

          {/* Language Grid */}
          <div className="grid grid-cols-2 gap-3">
            {languages.slice(1).map((lang) => {
              const isSelected = (user?.app_language ?? "en") === lang.code;
              return (
                <button
                  key={lang.code}
                  onClick={() => {
                    handleLanguageChange(lang.code);
                    onClose();
                  }}
                  className={`relative flex h-20 flex-col items-center border-solid justify-center rounded-xl bg-white transition-all ${
                    isSelected
                      ? "border-2 border-[#2D126B]"
                      : "border border-[#EBE0D5]"
                  }`}
                >
                  {isSelected && (
                    <div className="absolute right-2 top-1/3">
                      <CheckIcon />
                    </div>
                  )}

                  <span className="text-3xl font-medium text-gray-900">
                    {lang.native.charAt(0)}
                  </span>

                  <span className="mt-1 text-sm text-gray-700">
                    {lang.native}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer Buttons */}
          {/* <div className="mt-5 grid grid-cols-2 gap-2">
            <button
              onClick={onClose}
              className="w-full rounded-xl border border-solid border-[#2D126B] bg-white py-2.5 text-[#2D126B] transition hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                onClose();
              }}
              className="w-full rounded-xl bg-[#2D126B] py-2.5 text-white transition hover:opacity-90"
            >
              Continue
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default LanguageModal;
