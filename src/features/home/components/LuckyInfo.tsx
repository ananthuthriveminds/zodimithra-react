import ClockIcon from '@/assets/cosmic/clock-icon.png';
import LuckyIcon from '@/assets/cosmic/lucky-icon.png';
import NumberIcon from '@/assets/cosmic/number-icon.png';
import { useGetAuspiciousPeriodQuery } from '@/store/calendar/api/calendar-api';
import { fetchCoordinates } from '@/utils/common-utils';
import { zodiacLuckyData } from '@/utils/zodiac-mapping';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function LuckyInfo({ zodiacSign, memberData }: { zodiacSign: string, memberData?: any }) {
    const { t, i18n } = useTranslation();
    // Coordinates for "now"
    const [latitude, setLatitude] = useState<string>('');
    const [longitude, setLongitude] = useState<string>('');
    const [coordsForMember, setCoordsForMember] = useState<any>(null);

    useEffect(() => {
        // Reset coordinates to trigger loading state when member changes
        setLatitude('');
        setLongitude('');
        setCoordsForMember(null);

        if (!memberData) {
            setLatitude('10.98');
            setLongitude('76.23');
            setCoordsForMember(memberData);
            return;
        }

        // Use current_latitude and current_longitude if available
        if (memberData.current_latitude && memberData.current_longitude) {
            setLatitude(String(memberData.current_latitude));
            setLongitude(String(memberData.current_longitude));
            setCoordsForMember(memberData);
            return;
        }

        // Fallback to birth location coordinates
        if (memberData.latitude && memberData.longitude) {
            setLatitude(String(memberData.latitude));
            setLongitude(String(memberData.longitude));
            setCoordsForMember(memberData);
            return;
        }

        // Fetch coordinates based on location name
        const location = memberData.current_location ?? memberData.birth_place;
        if (location) {
            fetchCoordinates(location).then((coords) => {
                if (coords) {
                    setLatitude(coords.latitude);
                    setLongitude(coords.longitude);
                } else {
                    setLatitude('10.98');
                    setLongitude('76.23');
                }
                setCoordsForMember(memberData);
            }).catch(() => {
                setLatitude('10.98');
                setLongitude('76.23');
                setCoordsForMember(memberData);
            });
        } else {
            setLatitude('10.98');
            setLongitude('76.23');
            setCoordsForMember(memberData);
        }
    }, [memberData]);

    // Stabilize datetime to the nearest 5 minutes
    const todayIso = useMemo(() => {
        const d = new Date();
        d.setSeconds(0, 0);
        const minutes = d.getMinutes();
        d.setMinutes(minutes - (minutes % 5));

        return d.toISOString().split('.')[0] + 'Z';
    }, [memberData]);

    const hasCoords = !!latitude && !!longitude && coordsForMember === memberData;

    const { data: auspiciousData, isLoading: isAuspiciousLoading } = useGetAuspiciousPeriodQuery(
        { datetime: todayIso, coordinates: `${latitude},${longitude}`, ayanamsa: 1, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !hasCoords }
    );

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return '';
        try {
            const date = new Date(timeStr);
            if (isNaN(date.getTime())) return '';
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        } catch {
            return '';
        }
    };

    const abhijitMuhurat = auspiciousData?.muhurat?.find((m: any) =>
        m.name.toLowerCase().includes('abhijit')
    );
    const auspiciousTime = abhijitMuhurat?.period?.[0]?.start
        ? formatTime(abhijitMuhurat.period[0].start)
        : '12:01 PM';

    // Normalize sign to match our mapping keys (e.g., 'Aries', 'Taurus')
    const normalizedSign = zodiacSign.charAt(0).toUpperCase() + zodiacSign.slice(1).toLowerCase();
    const luckyData = zodiacLuckyData[normalizedSign] || { color: '—', colorCode: '#E5E7EB', number: '—' };

    const isLoading = isAuspiciousLoading || !latitude;
    const skeleton = <div className="h-4 w-12 animation-shimmer bg-gray-200 animate-pulse rounded-full" />;

    return (
        <div className="flex justify-between items-center w-full mb-8">
            <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4">
                <img src={LuckyIcon} alt="Lucky" className="w-8 h-8 rounded-full" />
                <p className="text-[#2f2f2fbb] font-body pt-1 text-xs whitespace-nowrap font-light">
                    {t('home.luckyInfo.lucky')}
                </p>
                <p className="text-[#FEB925] font-body text-sm font-semibold pt-1">
                    {isLoading ? skeleton : t(`colors.${luckyData.color}`)}
                </p>
            </div>
            <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4">
                <img src={NumberIcon} alt="Number" className="w-8 h-8 rounded-full" />
                <p className="text-[#2f2f2fbb] font-body pt-1 text-xs whitespace-nowrap font-light">
                    {t('home.luckyInfo.number')}
                </p>
                <p className="text-[#555555] font-body text-sm font-semibold pt-1">
                    {isLoading ? skeleton : luckyData.number}
                </p>
            </div>
            <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4">
                <img src={ClockIcon} alt="Clock" className="w-8 h-8 rounded-full" />
                <p className="text-[#2f2f2fbb] font-body pt-1 text-xs whitespace-nowrap font-light">
                    {t('home.luckyInfo.auspiciousTime')}
                </p>
                <p className="text-[#555555] font-body text-sm font-semibold pt-1">
                    {isLoading ? skeleton : auspiciousTime}
                </p>
            </div>
        </div>
    )
}