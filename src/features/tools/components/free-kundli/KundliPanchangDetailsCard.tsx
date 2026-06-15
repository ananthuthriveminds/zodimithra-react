import type { PanchangResponse } from "@/types/calendar/calendar-types";
import { useTranslation } from "react-i18next";

interface KundliPanchangDetailsCardProps {
    panchangData?: PanchangResponse['data'];
    targetDate: Date;
}

export default function KundliPanchangDetailsCard({ panchangData, targetDate }: KundliPanchangDetailsCardProps) {
    const { t } = useTranslation();
    const getActiveItem = (items?: any[], targetDateInput: Date = new Date()) => {
        if (!items || items.length === 0) return undefined;
        const targetTime = targetDateInput.getTime();
        const active = items.find((item: any) => {
            if (!item.start || !item.end) return false;
            const start = new Date(item.start).getTime();
            const end = new Date(item.end).getTime();
            return start <= targetTime && targetTime <= end;
        });
        return active || items[0]; // fallback to first item if none active
    };

    const activeTithi = getActiveItem(panchangData?.tithi, targetDate);
    const activeKarana = getActiveItem(panchangData?.karana, targetDate);
    const activeNakshatra = getActiveItem(panchangData?.nakshatra, targetDate);
    const activeYoga = getActiveItem(panchangData?.yoga, targetDate);

    const details = [
        { label: t('tools.freeKundli.panchangDetails.tithi'), value: activeTithi ? `${activeTithi.name}` : '-' },
        { label: t('tools.freeKundli.panchangDetails.karan'), value: activeKarana?.name || '-' },
        { label: t('tools.freeKundli.panchangDetails.yog'), value: activeYoga ? `${activeYoga.name}` : '-' },
        { label: t('tools.freeKundli.panchangDetails.nakshatra'), value: activeNakshatra ? `${activeNakshatra.name}` : '-' },
    ];

    return (
        <div className="mb-4">
            <p className="text-lg font-body font-semibold text-[#2D126B] pb-4">{t('tools.freeKundli.panchangDetails.title')}</p>

            <div className="flex flex-col rounded-2xl border border-[#2D126B] border-solid overflow-hidden">
                {details.map((detail, index) => (
                    <div
                        key={index}
                        className={`flex items-center font-body-content justify-between px-4 py-3 ${index !== details.length - 1 ? 'border-b border-[#2D126B]' : ''}`}
                    >
                        <span className="text-xs text-[#0A0A0A] font-medium">{detail.label}</span>
                        <span className="text-xs font-medium text-[#0A0A0A] text-right">{detail.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
