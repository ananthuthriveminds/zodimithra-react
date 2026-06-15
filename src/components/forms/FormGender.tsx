import React from "react";

interface FormGenderProps {
  title: string;
  value: "male" | "female";
  setValue: (value: "male" | "female") => void;
}

const FormGender = ({ title, value, setValue }: FormGenderProps) => {
  return (
    <div className="pb-3">
      <p className="text-xs text-[#0A0A0A] font-light pb-1">{title}</p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setValue("male")}
          className={`${
            value === "male"
              ? "bg-[#2D126B] text-white"
              : "bg-white border border-solid border-[#2D126B] text-[#2D126B]"
          } w-24 py-3 text-center rounded-xl text-xs`}
        >
          Male
        </button>

        <button
          type="button"
          onClick={() => setValue("female")}
          className={`${
            value === "female"
              ? "bg-[#2D126B] text-white"
              : "bg-white border border-solid border-[#2D126B] text-[#2D126B]"
          } w-24 py-3 text-center rounded-xl text-xs`}
        >
          Female
        </button>
      </div>
    </div>
  );
};

export default FormGender;
