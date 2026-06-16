import { formatMinutesToDuration } from "@/utils/common-utils";
import { Clock, Phone, Video } from "lucide-react";
import { useNativeApp } from "@/context/NativeAppContext";

interface VastuInfoBarProps {
  duration: string | null;
  price: number;
}

export default function VastuInfoBar({ duration, price }: VastuInfoBarProps) {
  const { showPayments } = useNativeApp();

  return (
    <div className="bg-[#0A0A0A] px-5 py-4 flex items-center justify-between border-b border-[#E8E1DA]">
      {duration && (
        <div className="flex items-center gap-2 text-xs font-header text-white">
          <Clock size={16} />
          <span>{formatMinutesToDuration(Number(duration))}</span>
        </div>
      )}
      <div className="flex items-center gap-2 text-xs font-header text-white">
        <Phone size={16} />
        <span>Video Call / Visit</span>
      </div>
      {showPayments ? (
        <div className="text-xs font-header font-bold text-white">
          ₹{Number(price).toLocaleString("en-IN")}
        </div>
      ) : (
        <div />
      )}
    </div>
  );
}
