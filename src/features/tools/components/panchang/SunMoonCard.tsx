import { Sunrise, Sunset, Moon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SunMoonData {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
}

interface SunMoonCardProps {
    data: SunMoonData;
}

export default function SunMoonCard({ data }: SunMoonCardProps) {
    const { t } = useTranslation();
    return (
        <div className="p-4 mb-4 card-shadow rounded-2xl">
            <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Sunrise size={24} className="text-[#D1197E] stroke-[1.5]" />
                    <span className="text-xs text-[#7A7A7A]">
                        {t('tools.panchang.sunMoon.sunrise')}
                    </span>
                    <span className="text-sm text-[#0A0A0A]">{data.sunrise}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Sunset size={24} className="text-[#D1197E] stroke-[1.5]" />
                    <span className="text-xs text-[#7A7A7A]">
                        {t('tools.panchang.sunMoon.sunset')}
                    </span>
                    <span className="text-sm text-[#0A0A0A]">{data.sunset}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Moon size={24} className="text-[#D1197E] stroke-[1.5]" />
                    <span className="text-xs text-[#7A7A7A]">
                        {t('tools.panchang.sunMoon.moonrise')}
                    </span>
                    <span className="text-sm text-[#0A0A0A]">{data.moonrise}</span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1.5">
                    <Moon size={24} className="text-[#D1197E] stroke-[1.5]" />
                    <span className="text-xs text-[#7A7A7A]">
                        {t('tools.panchang.sunMoon.moonset')}
                    </span>
                    <span className="text-sm text-[#0A0A0A]">{data.moonset}</span>
                </div>
            </div>
        </div>
    );
}
