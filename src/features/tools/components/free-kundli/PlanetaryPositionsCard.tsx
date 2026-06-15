import { useGetPlanetPositionQuery } from "@/store/calendar/api/calendar-api";
import { useTranslation } from "react-i18next";

interface PlanetaryPositionsCardProps {
    datetime: string;
    latitude: string;
    longitude: string;
    hasCoords: boolean;
}

export default function PlanetaryPositionsCard({ datetime, latitude, longitude, hasCoords }: PlanetaryPositionsCardProps) {
    const { t, i18n } = useTranslation();
    const { data: planetsData, isLoading } = useGetPlanetPositionQuery(
        {
            datetime,
            coordinates: `${latitude},${longitude}`,
            ayanamsa: 1,
            lang: (i18n.language || 'en').split('-')[0]
        },
        { skip: !hasCoords }
    );

    const formatDegreesToDMS = (decimalDegrees: number): string => {
        const degrees = Math.floor(decimalDegrees);
        const totalMinutes = (decimalDegrees - degrees) * 60;
        const minutes = Math.floor(totalMinutes);
        const seconds = Math.round((totalMinutes - minutes) * 60);
        return `${degrees}°${minutes}'${seconds}"`;
    };

    const planetsList = planetsData?.planet_position || [];

    return (
        <div className="flex flex-col mb-4">
            <p className="text-lg font-body font-semibold text-[#2D126B] mb-4">{t('tools.freeKundli.planetaryPositions.title')}</p>

            <div className="rounded-2xl font-body-content border border-[#2D126B]">

                {/* Header */}
                <div className="grid grid-cols-3 rounded-tl-2xl rounded-tr-2xl bg-[#2D126B] px-4 py-3  border border-[#2D126B]">
                    <span className="text-xs font-semibold text-white  uppercase">{t('tools.freeKundli.planetaryPositions.planet')}</span>
                    <span className="text-xs font-semibold text-white  uppercase text-center ml-2">{t('tools.freeKundli.planetaryPositions.sign')}</span>
                    <span className="text-xs font-semibold text-white  uppercase text-right">{t('tools.freeKundli.planetaryPositions.degree')}</span>
                </div>

                {/* Rows */}
                <div className="flex flex-col">
                    {isLoading ? (
                        <div className="flex items-center justify-center p-8 text-sm text-[#8C7A6B]">{t('tools.freeKundli.planetaryPositions.loading')}</div>
                    ) : planetsList.length > 0 ? (
                        planetsList.map((row: any, idx: number) => (
                            <div
                                key={idx}
                                className={`grid grid-cols-3 px-4 py-2.5  ${idx !== planetsList.length - 1 ? 'border-b border-[#2D126B]' : ''
                                    }`}
                            >
                                <span className="text-xs text-text-primary font-medium">
                                    {row.name} {row.is_retrograde ? '(R)' : ''}
                                </span>
                                <span className="text-xs text-text-primary font-medium text-center">{row.rasi?.name || '-'}</span>
                                <span className="text-xs text-text-primary font-medium text-right tracking-wide">
                                    {formatDegreesToDMS(row.degree)}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="flex items-center justify-center p-8 text-xs text-[#8C7A6B]">{t('tools.freeKundli.planetaryPositions.unavailable')}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
