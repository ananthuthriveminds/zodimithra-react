import { useState } from 'react';
import { useGetChartQuery } from "@/store/calendar/api/calendar-api";
import { useTranslation } from "react-i18next";

interface NavamsaChartCardProps {
    datetime: string;
    latitude: string;
    longitude: string;
    hasCoords: boolean;
}

export default function NavamsaChartCard({ datetime, latitude, longitude, hasCoords }: NavamsaChartCardProps) {
    const { t, i18n } = useTranslation();
    const [chartType, setChartType] = useState<'north-indian' | 'south-indian'>('south-indian');

    const { data: chartData, isLoading } = useGetChartQuery(
        {
            datetime,
            coordinates: `${latitude},${longitude}`,
            ayanamsa: 1,
            chart_type: 'navamsa',
            chart_style: chartType,
            lang: (i18n.language || 'en').split('-')[0]
        },
        { skip: !hasCoords }
    );

    return (
        <div className="flex flex-col mb-4">
            <p className="text-lg font-body font-semibold text-[#2D126B] pb-4">{t('tools.freeKundli.navamsaChart.title')}</p>

            <div className="flex gap-2 pb-4">
                <button
                    onClick={() => setChartType('north-indian')}
                    className={`flex-1 py-3 border border-[#2D126B] border-solid font-button rounded-full font-light text-sm  ${chartType === 'north-indian'
                        ? 'bg-[#2D126B] text-[#ffffff]'
                        : 'bg-[#D5D0E1] text-[#2D126B]'
                        }`}
                >
                    {t('tools.freeKundli.navamsaChart.northIndian')}
                </button>
                <button
                    onClick={() => setChartType('south-indian')}
                    className={`flex-1 py-3 border border-[#2D126B] rounded-full font-button font-light text-sm transition-colors ${chartType === 'south-indian'
                        ? 'bg-[#2D126B] text-[#ffffff]'
                        : 'bg-[#D5D0E1] text-[#2D126B]'
                        }`}
                >
                    {t('tools.freeKundli.navamsaChart.southIndian')}
                </button>
            </div>

            <div className="rounded-2xl p-6 card-shadow flex flex-col items-center justify-center">
                {isLoading ? (
                    <div className="text-sm text-[#8C7A6B]">{t('tools.freeKundli.navamsaChart.loading')}</div>
                ) : chartData?.svg ? (
                    <div
                        className="w-full flex items-center  justify-center [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-w-100"
                        dangerouslySetInnerHTML={{ __html: chartData.svg }}
                    />
                ) : (
                    <div className="text-sm text-[#8C7A6B]">{t('tools.freeKundli.navamsaChart.unavailable')}</div>
                )}
            </div>
        </div>
    );
}
