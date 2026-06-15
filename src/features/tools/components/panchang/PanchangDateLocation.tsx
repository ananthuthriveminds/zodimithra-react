import { MapPin } from "lucide-react";

interface DateLocationProps {
    dateLabel: string;
    dateMeta: string;
    location: string;
}

export default function PanchangDateLocation({ dateLabel, dateMeta, location }: DateLocationProps) {
    return (
        <div
            className=" px-5 py-4 flex items-center justify-between mb-4 card-shadow rounded-2xl"
        >
            <div className="flex flex-col gap-0.5">
                <p className="text-md font-semibold text-[#2D126B]">
                    {dateLabel}
                </p>
                <p className="text-xs text-[#7A7A7A] tracking-wide font-normal">{dateMeta}</p>
            </div>
            <div className="bg-[#2D126B] px-4 py-2 rounded-full flex items-center justify-center gap-1 cursor-pointer">
                <MapPin size={18} color="#fff" />
                <span className="text-xs text-white">{location}</span>
            </div>
        </div>
    );
}
