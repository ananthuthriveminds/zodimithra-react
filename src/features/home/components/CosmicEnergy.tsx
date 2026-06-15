import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Langa from '@/assets/cosmic/langa.png';
import Moon from '@/assets/cosmic/moon.png';
import Sun from '@/assets/cosmic/sun.png';
import { useGetPlanetPositionQuery } from '@/store/calendar/api/calendar-api';
import { useGetVedikaHoroscopeQuery } from '@/store/home/api/home-api';
import { fetchCoordinates } from '@/utils/common-utils';
import { toWesternSign } from '@/utils/zodiac-mapping';
import { ArrowRight } from 'lucide-react';
import { motion } from "framer-motion";
import ParagraphSkeleton from '@/components/common/ParagraphSkeleton';


const normalizeText = (value?: string) =>
    (value || '')
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .replace(/\s+/g, ' ')
        .trim();

const findPlanet = (planets: any[], aliases: string[]) => {
    const normalizedAliases = aliases.map(normalizeText);
    return planets.find((planet: any) => {
        const candidates = [
            planet?.name,
            planet?.display_name,
            planet?.label,
            planet?.planet,
            planet?.body,
            planet?.rasi?.name,
            planet?.rashi?.name,
            planet?.rasi?.vedic_name,
            planet?.rashi?.vedic_name,
        ].filter(Boolean).map(normalizeText);

        return candidates.some((candidate: string) =>
            normalizedAliases.some((alias) => candidate === alias || candidate.includes(alias) || alias.includes(candidate))
        );
    });
};


export default function CosmicEnergy({ zodiacSign, memberData, isUser }: { zodiacSign: string, memberData?: any, isUser?: boolean }) {
    const { t, i18n } = useTranslation();

    const { data: horoscopeData, isLoading, isError } = useGetVedikaHoroscopeQuery(
        { rashi: zodiacSign, period: 'daily', lang: i18n.language },
        { skip: !zodiacSign }
    );

    const description = horoscopeData?.data?.summary;
    const [isExpanded, setIsExpanded] = useState(false);

    const [latitude, setLatitude] = useState<string>('');
    const [longitude, setLongitude] = useState<string>('');
    const [coordsForMember, setCoordsForMember] = useState(null);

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

        if (isUser) {
            const location = memberData.current_location || memberData.birth_place;
            if (location) {
                fetchCoordinates(location)
                    .then((coords) => {
                        if (coords) {
                            setLatitude(coords.latitude);
                            setLongitude(coords.longitude);
                        } else {
                            setLatitude('10.98');
                            setLongitude('76.23');
                        }
                        setCoordsForMember(memberData);
                    })
                    .catch(() => {
                        setLatitude('10.98');
                        setLongitude('76.23');
                        setCoordsForMember(memberData);
                    });
            } else {
                setLatitude('10.98');
                setLongitude('76.23');
                setCoordsForMember(memberData);
            }
        } else {
            if (memberData.current_latitude && memberData.current_longitude) {
                setLatitude(String(memberData.current_latitude));
                setLongitude(String(memberData.current_longitude));
            } else if (memberData.latitude && memberData.longitude) {
                setLatitude(String(memberData.latitude));
                setLongitude(String(memberData.longitude));
            } else {
                setLatitude('10.98');
                setLongitude('76.23');
            }
            setCoordsForMember(memberData);
        }
    }, [memberData, isUser]);

    const datetimeIso = useMemo(() => {
        let d = new Date();
        if (memberData?.date_of_birth) {
            try {
                if (memberData.birth_time) {
                    const [year, month, day] = memberData.date_of_birth.split('-');
                    const [hours, minutes] = memberData.birth_time.split(':');
                    d = new Date(Number(year), Number(month) - 1, Number(day), Number(hours), Number(minutes), 0);
                } else {
                    d = new Date(memberData.date_of_birth);
                }
            } catch (e) {
                d = new Date();
            }
        }

        if (isNaN(d.getTime())) {
            d = new Date();
        }

        if (!memberData?.date_of_birth) {
            d.setSeconds(0, 0);
            const minutes = d.getMinutes();
            d.setMinutes(minutes - (minutes % 5));
        }

        return d.toISOString().split('.')[0] + 'Z';
    }, [memberData]);
    const hasCoords = !!latitude && !!longitude && coordsForMember === memberData;

    const { data: planetData, isLoading: isPlanetLoading } = useGetPlanetPositionQuery(
        { datetime: datetimeIso, coordinates: `${latitude},${longitude}`, ayanamsa: 1, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !hasCoords }
    );

    const planets: any[] = planetData?.planet_position || [];
    const sunPlanet = findPlanet(planets, [
        'Sun', 'Surya', 'Ravi', 'Aditya', 'Bhanu',
        t('home.cosmicEnergy.planets.sun'),
    ]);
    const moonPlanet = findPlanet(planets, [
        'Moon', 'Chandra', 'Soma', 'Indu', 'Sashi', 'Shashi',
        t('home.cosmicEnergy.planets.moon'),
    ]);
    const risingPlanet = findPlanet(planets, [
        'Ascendant', 'Lagna', 'Lagnam',
        t('home.cosmicEnergy.planets.raising'),
    ]);

    const sunRasi = sunPlanet?.rasi?.name || sunPlanet?.rashi?.name || sunPlanet?.rasi?.vedic_name || sunPlanet?.rashi?.vedic_name;
    const moonRasi = moonPlanet?.rasi?.name || moonPlanet?.rashi?.name || moonPlanet?.rasi?.vedic_name || moonPlanet?.rashi?.vedic_name;
    const risingRasi = risingPlanet?.rasi?.name || risingPlanet?.rashi?.name || risingPlanet?.rasi?.vedic_name || risingPlanet?.rashi?.vedic_name;

    const sunSign = toWesternSign(sunRasi);
    const moonSign = toWesternSign(moonRasi);
    const risingSign = toWesternSign(risingRasi);

    const getLocalizedZodiacSign = (sign?: string) => {
        if (!sign || sign === '—') return '—';
        return t(`zodiac.${sign}`, { defaultValue: sign });
    };

    const signSkeleton = <span className="inline-block w-14 h-2.5 animation-shimmer bg-gray-200 rounded-full animate-pulse" />;

    const isActuallyLoading = isPlanetLoading || !latitude;

    return (
        <section className="p-4 mb-8 card-shadow rounded-4xl w-full">
            <h1 className="text-lg font-body text-center pb-2 font-extrabold text-gradient">
                {t('home.cosmicEnergy.title')}
            </h1>

            {isLoading ? (
                <ParagraphSkeleton />
            ) : isError || !description ? (
                <p className="text-[13px] text-[#4A3A2C] font-medium leading-relaxed mb-4">
                    {t('home.cosmicEnergy.unableToLoad')}
                </p>
            ) : (
                <>
                    <motion.div
                        initial={false}
                        animate={{ height: isExpanded ? "auto" : 72 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden"
                    >
                        <p className="text-sm font-body text-center text-[#2f2f2fbb] font-medium leading-[1.6]">
                            {description}
                        </p>
                    </motion.div>
                    <span
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="font-bold font-body text-center w-full cursor-pointer text-xs text-text-primary mt-1 inline-block"
                    >
                        {isExpanded ? t('home.cosmicEnergy.readLess') : t('home.cosmicEnergy.readMore')}
                    </span>
                </>
            )}

            <div className="flex justify-between items-center w-full pb-5 mt-10">
                <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4 relative">
                    <img src={Sun} alt="Sun" className="w-16 h-16 rounded-full absolute -top-8" style={{ boxShadow: '0 8px 8px rgba(0, 0, 0, 0.2)' }} />
                    <p className="text-[#be6e40] font-body pt-6 text-xs font-medium">{t('home.cosmicEnergy.planets.sun')}</p>
                    <p className="text-black text-sm font-body font-semibold">{isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(sunSign)}</p>
                </div>
                <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4 relative">
                    <img src={Moon} alt="Moon" className="w-16 h-16 rounded-full absolute -top-8" style={{ boxShadow: '0 8px 8px rgba(0, 0, 0, 0.2)' }} />
                    <p className="text-[#be6e40] font-body pt-6 text-xs font-medium">{t('home.cosmicEnergy.planets.moon')}</p>
                    <p className="text-black text-sm font-body font-semibold">{isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(moonSign)}</p>
                </div>
                <div className="flex flex-col items-center card-shadow w-[32%] rounded-4xl p-4 relative">
                    <img src={Langa} alt="Langa" className="w-16 h-16 rounded-full absolute -top-8" style={{ boxShadow: '0 8px 8px rgba(0, 0, 0, 0.2)' }} />
                    <p className="text-[#be6e40] font-body pt-6 text-xs font-medium">{t('home.cosmicEnergy.planets.raising')}</p>
                    <p className="text-black text-sm font-body font-semibold">{isActuallyLoading ? signSkeleton : getLocalizedZodiacSign(risingSign)}</p>
                </div>
            </div>

            {!isLoading && !isError && (
                <div
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center justify-center gap-2 text-[#D1197E] transition-opacity"
                >
                    <h1 className='text-sm font-body font-semibold'>{isExpanded ? t('home.cosmicEnergy.readLess') : t('home.cosmicEnergy.readFull')}</h1>
                    <ArrowRight size={16} color={"#D1197E"} className={`transition-transform ${isExpanded ? '-rotate-90' : ''}`} />
                </div>
            )}
        </section>
    );
}
