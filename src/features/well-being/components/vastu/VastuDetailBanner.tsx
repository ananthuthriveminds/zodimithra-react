import { useNavigate } from "react-router-dom";
import { ChevronLeft, Star, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { MEDIA_URL } from "@/config/api";

interface VastuDetailBannerProps {
  image: string;
  name: string;
  ratingAvg: number;
  ratingCount: number;
  totalBookings: number;
}

export default function VastuDetailBanner({
  image,
  name,
  ratingAvg,
  ratingCount,
  totalBookings,
}: VastuDetailBannerProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="relative h-67 w-full">
      <img
        src={`${MEDIA_URL}/${image}`}
        alt={name}
        className="w-full h-full rounded-tr-3xl rounded-tl-3xl object-cover"
      />
      <div className="absolute inset-0  rounded-tr-3xl rounded-tl-3xl bg-linear-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute bottom-6 left-5 pr-5">
        <h1 className="text-md font-medium tracking-wider font-header text-white mb-2 leading-tight">
          {name}
        </h1>
        <div className="flex items-center gap-4 text-white/90 text-sm">
          <div className="flex items-center gap-1.5 text-xs font-header">
            <Star size={14} className="fill-[#ffffff] text-[#ffffff]" />
            <span>
              {ratingAvg || "4.9"} ({ratingCount || "3200"})
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-header">
            <Users size={14} />
            <span>{totalBookings || "20K+"}+ consulted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
