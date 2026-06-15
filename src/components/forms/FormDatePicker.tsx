import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";

interface FormDatepickerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  placeHolder: string;
  value: string;
  setValue: (value: string) => void;
}

const FormDatePicker = ({
  open,
  setOpen,
  title,
  placeHolder,
  value,
  setValue,
}: FormDatepickerProps) => {
  return (
    <div className="pb-3">
      <p className="text-xs text-[#0A0A0A] font-light pb-1">{title}</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="w-full flex items-center gap-2 bg-[#ECECEC80] border border-[#ececec] rounded-2xl px-4 py-4">
            <CalendarIcon
              size={16}
              className="text-[#2D126B] shrink-0"
              strokeWidth={1.5}
            />
            <span
              className={`text-xs ${value ? "text-[#0A0A0A]" : "text-[#757575]"}`}
            >
              {value || placeHolder}
            </span>
          </div>
        </PopoverTrigger>
        <PopoverContent
          className="w-full p-0 bg-white z-1100 rounded-2xl shadow-lg border-none"
          align="start"
        >
          <Calendar
            mode="single"
            selected={value ? new Date(value) : undefined}
            onSelect={(date) => {
              if (date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, "0");
                const day = String(date.getDate()).padStart(2, "0");
                setValue(`${year}-${month}-${day}`);
                setOpen(false);
              }
            }}
            className="rounded-3xl border shadow-sm bg-white"
            captionLayout="dropdown"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default FormDatePicker;
