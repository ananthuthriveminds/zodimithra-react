import { useRef, useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface TimeInputFieldProps {
    value: string;
    onChange: (value: string) => void;
    hasError?: boolean;
    /** Override the outer container classes (border, bg, radius, height) */
    containerClassName?: string;
    /** Override the Clock icon color */
    iconClassName?: string;
}

export default function TimeInputField({
    value,
    onChange,
    hasError,
    containerClassName,
    iconClassName = "text-[#855940]",
}: TimeInputFieldProps) {
    const parse = (v: string) => {
        const [hm = "", p = ""] = v.split(" ");
        const [h = "", m = ""] = hm.split(":");
        return { h, m, p };
    };

    const { h: initH, m: initM, p: initP } = parse(value);
    const [hours, setHours] = useState(initH);
    const [minutes, setMinutes] = useState(initM);
    const [period, setPeriod] = useState(initP);
    const [hourError, setHourError] = useState("");

    const hoursRef = useRef<HTMLInputElement>(null);
    const minutesRef = useRef<HTMLInputElement>(null);
    const periodRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const h = parseInt(hours, 10);
        const m = parseInt(minutes, 10);
        const p = period.toUpperCase();
        const valid =
            hours.length === 2 &&
            minutes.length === 2 &&
            (p === "AM" || p === "PM") &&
            h >= 1 && h <= 12 &&
            m >= 0 && m <= 59;
        onChange(valid ? `${hours}:${minutes} ${p}` : "");
    }, [hours, minutes, period]);

    const handleHours = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, "").slice(0, 2);
        setHours(val);
        if (val.length === 2) {
            const h = parseInt(val, 10);
            setHourError(h > 12 ? "Use 12-hour format (01–12)" : "");
            if (h <= 12) minutesRef.current?.focus();
        } else {
            setHourError("");
        }
    };

    const handleMinutes = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, "").slice(0, 2);
        setMinutes(val);
        if (val.length === 2) periodRef.current?.focus();
    };

    const handlePeriod = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^aAmMpP]/g, "").slice(0, 2);
        setPeriod(val);
    };

    const handleMinutesKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && minutes === "") hoursRef.current?.focus();
    };

    const handlePeriodKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && period === "") minutesRef.current?.focus();
    };

    const base =
        containerClassName ??
        `flex items-center gap-2 h-10 px-5 rounded-xl border bg-[#ececec]/50 focus-within:border-[#ECECEC] transition-colors ${hasError ? "border-red-400" : "border-[#ECECEC]"}`;

    const inputClass =
        "min-w-0 flex-1 bg-transparent outline-none text-center text-sm text-[#2B1B12] placeholder:text-[#989898]";

    return (
        <div className="w-full">
            <div className={base}>
                <Clock size={18} color="#2D126B" className={`shrink-0 ${iconClassName}`} />
                <input
                    ref={hoursRef}
                    type="text"
                    inputMode="numeric"
                    placeholder="HH"
                    value={hours}
                    onChange={handleHours}
                    className={inputClass}
                />
                <span className="font-bold text-[#2D126B] shrink-0">:</span>
                <input
                    ref={minutesRef}
                    type="text"
                    inputMode="numeric"
                    placeholder="MM"
                    value={minutes}
                    onChange={handleMinutes}
                    onKeyDown={handleMinutesKeyDown}
                    className={inputClass}
                />
                <span className="text-[#2D126B] shrink-0 select-none">|</span>
                <input
                    ref={periodRef}
                    type="text"
                    placeholder="AM"
                    value={period}
                    onChange={handlePeriod}
                    onKeyDown={handlePeriodKeyDown}
                    style={{ textTransform: "uppercase" }}
                    className={inputClass}
                />
            </div>
            {hourError && (
                <p className="text-red-500 text-[12px] mt-1 pl-1">{hourError}</p>
            )}
        </div>
    );
}
