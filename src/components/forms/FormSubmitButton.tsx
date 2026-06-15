import React from "react";

interface FormSubmitButtonProps {
  title: string;
  disabled?: boolean;
  handleSubmit: any;
}

const FormSubmitButton = ({
  title,
  disabled = false,
  handleSubmit,
}: FormSubmitButtonProps) => {
  return (
    <button
      onClick={handleSubmit}
      disabled={disabled}
      className={`${disabled ? "bg-[#2d126b77]" : "bg-[#2D126B]"} w-full py-4 rounded-4xl text-white text-center`}
    >
      {title}
    </button>
  );
};

export default FormSubmitButton;
