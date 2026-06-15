interface FormInputProps {
  title: string;
  placeHolder: string;
  value: string;
  setValue: (value: string) => void;
}

const FormInput = ({ title, placeHolder, value, setValue }: FormInputProps) => {
  return (
    <div className="pb-3">
      <p className="text-xs text-[#0A0A0A] font-light pb-1">{title}</p>
      <input
        className="bg-[#ECECEC80] w-full outline-none text-[#0A0A0A] border border-[#ececec] rounded-2xl px-4 py-3 placeholder:text-xs placeholder:text-[#757575]"
        placeholder={placeHolder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

export default FormInput;
