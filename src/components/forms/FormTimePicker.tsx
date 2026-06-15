import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Clock } from "lucide-react";

interface FormTimepickerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  placeHolder: string;
  value: string;
  setValue: (value: string) => void;
}

const FormTimePicker = ({
  open,
  setOpen,
  title,
  placeHolder,
  value,
  setValue,
}: FormTimepickerProps) => {
  // Parse 24h string to 12h components
  const parseTime = (timeStr: string) => {
    if (!timeStr) return { hour: "12", minute: "00", period: "AM" };
    const [hStr, mStr] = timeStr.split(":");
    const h = parseInt(hStr) || 0;
    const m = parseInt(mStr) || 0;
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return {
      hour: String(hour12).padStart(2, "0"),
      minute: String(m).padStart(2, "0"),
      period,
    };
  };

  const { hour, minute, period } = parseTime(value);

  const setTimeComponent = (
    type: "hour" | "minute" | "period",
    val: string,
  ) => {
    let h = parseInt(hour);
    let m = parseInt(minute);
    let p = period;

    if (type === "hour") h = parseInt(val);
    if (type === "minute") m = parseInt(val);
    if (type === "period") p = val;

    const h24 = p === "AM" ? (h === 12 ? 0 : h) : h === 12 ? 12 : h + 12;
    setValue(`${String(h24).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  };

  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0"),
  );
  const minutes = Array.from({ length: 60 }, (_, i) =>
    String(i).padStart(2, "0"),
  );
  const periods = ["AM", "PM"];

  const displayTime = value
    ? (() => {
        const { hour, minute, period } = parseTime(value);
        return `${hour}:${minute} ${period}`;
      })()
    : placeHolder;

  return (
    <div className="pb-3">
      <p className="text-xs text-[#0A0A0A] font-light pb-1">{title}</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="w-full flex items-center gap-2 bg-[#ECECEC80] border border-[#ececec] rounded-2xl px-4 py-4">
            <Clock
              size={16}
              className="text-[#2D126B] shrink-0"
              strokeWidth={1.5}
            />
            <span
              className={`text-xs ${value ? "text-[#0A0A0A]" : "text-[#757575]"}`}
            >
              {displayTime || placeHolder}
            </span>
          </div>
        </PopoverTrigger>
        <PopoverContent
          className="w-65 p-0 bg-white border border-[#EBE0D5] rounded-2xl shadow-xl overflow-hidden"
          align="start"
        >
          <div className="flex h-55">
            {/* Hours */}
            <div className="flex-1 overflow-y-auto py-2 border-r border-[#ececec]">
              <div className="text-[9px] text-center font-bold text-[#2D126B] mb-1 uppercase tracking-widest">
                Hours
              </div>
              {hours.map((h) => (
                <button
                  key={h}
                  onClick={() => setTimeComponent("hour", h)}
                  className={`w-full py-2 text-sm font-semibold transition-colors ${hour === h ? "bg-[#2D126B] text-white" : "text-[#0A0A0A] hover:bg-[#FDFBF5]"}`}
                >
                  {h}
                </button>
              ))}
            </div>
            {/* Minutes */}
            <div className="flex-1 overflow-y-auto py-2 border-r border-[#ececec]">
              <div className="text-[9px] text-center font-bold text-[#2D126B] mb-1 uppercase tracking-widest">
                Mins
              </div>
              {minutes.map((m) => (
                <button
                  key={m}
                  onClick={() => setTimeComponent("minute", m)}
                  className={`w-full py-2 text-sm font-semibold transition-colors ${minute === m ? "bg-[#2D126B] text-white" : "text-[#0A0A0A] hover:bg-[#FDFBF5]"}`}
                >
                  {m}
                </button>
              ))}
            </div>
            {/* Period */}
            <div className="flex-1 py-2">
              <div className="text-[9px] text-center font-bold text-[#2D126B] mb-1 uppercase tracking-widest">
                AM/PM
              </div>
              {periods.map((p) => (
                <button
                  key={p}
                  onClick={() => setTimeComponent("period", p)}
                  className={`w-full py-2 text-sm font-semibold transition-colors ${period === p ? "bg-[#2D126B] text-white" : "text-[#0A0A0A] hover:bg-[#FDFBF5]"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="p-2 border-t border-[#ececec] bg-[#FDFBF5] flex justify-center">
            <button
              onClick={() => setOpen(false)}
              className="w-full py-2 bg-[#2D126B] text-white text-xs font-bold rounded-xl shadow-md active:scale-95 transition-all"
            >
              Confirm Time
            </button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default FormTimePicker;
