import { formatMinutesToDuration } from '@/utils/common-utils';
import { Clock, MapPin } from 'lucide-react';
import { useNativeApp } from '@/context/NativeAppContext';

interface EPoojaInfoBarProps {
    duration: string | null;
    location: string | null;
    price: number;
}

export default function EPoojaInfoBar({ duration, location, price }: EPoojaInfoBarProps) {
    const { showPayments } = useNativeApp();

    return (
        <div className="bg-[#0A0A0A] px-5 py-4 flex items-center justify-between border-b border-[#E8E1DA]">
            {duration && (
                <div className="flex items-center gap-2 text-xs font-header text-white">
                    <Clock size={16} />
                    <span>{formatMinutesToDuration(Number(duration))}</span>
                </div>
            )}
            {location && (
                <div className="flex items-center gap-2 text-xs font-header text-white">
                    <MapPin size={16} />
                    <span className="truncate max-w-35">{location}</span>
                </div>
            )}
            {showPayments ? (
                <div className="text-xs font-header font-bold text-white">
                    ₹{Number(price).toLocaleString('en-IN')}
                </div>
            ) : (
                <div />
            )}
        </div>
    );
}
