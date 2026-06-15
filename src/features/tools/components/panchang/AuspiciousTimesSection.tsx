import { useTranslation } from 'react-i18next';

interface TimingsData {
    abhijeetMuhurat: string;
    guliKaal: string;
    rahuKaal: string;
    yamghantKaal: string;
}

interface AuspiciousTimesProps {
    data: TimingsData;
}

export default function AuspiciousTimesSection({ data }: AuspiciousTimesProps) {
    const { t } = useTranslation();
    return (
        <div
            className="rounded-2xl px-4 py-5 mb-4 card-shadow">
            <p className="text-md font-body font-semibold text-[#2D126B] mb-3">
                {t('tools.panchang.auspiciousTimes.title')}
            </p>

            <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#EEEAFF] border border-[#2D126B] rounded-2xl px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-xs text-center text-[#2D126B]">
                        {t('tools.panchang.auspiciousTimes.abhijeetMuhurat')}
                    </span>
                    <span className="text-[12px] font-medium text-[#2D126B] tracking-wide">
                        {data.abhijeetMuhurat}
                    </span>
                </div>

                <div className="bg-[#EEEAFF] border border-[#2D126B] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-xs text-center text-[#2D126B]">
                        {t('tools.panchang.auspiciousTimes.guliKaal')}
                    </span>
                    <span className="text-[12px] font-medium text-[#2D126B] tracking-wide">
                        {data.guliKaal}
                    </span>
                </div>

                <div className="bg-[#EEEAFF] border border-[#2D126B] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-xs text-center text-[#2D126B]">
                        {t('tools.panchang.auspiciousTimes.rahuKaal')}
                    </span>
                    <span className="text-[12px] font-medium text-[#2D126B] tracking-wide">
                        {data.rahuKaal}
                    </span>
                </div>

                <div className="bg-[#EEEAFF] border border-[#2D126B] rounded-[10px] px-3 py-2.5 flex flex-col gap-0.5">
                    <span className="text-xs text-center text-[#2D126B]">
                        {t('tools.panchang.auspiciousTimes.yamghantKaal')}
                    </span>
                    <span className="text-[12px] font-medium text-[#2D126B] tracking-wide">
                        {data.yamghantKaal}
                    </span>
                </div>
            </div>
        </div>
    );
}
