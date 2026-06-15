import { useTranslation } from 'react-i18next';

interface HinduCalendarData {
    vikram: string | number | undefined;
    shaka: string | number | undefined;
    month: string;
    paksha: string;
}

interface HinduCalendarCardProps {
    data: HinduCalendarData;
}

export default function HinduCalendarCard({ data }: HinduCalendarCardProps) {
    const { t } = useTranslation();
    return (
        <div className="mt-4 rounded-2xl p-5 card-shadow mb-4">
            <h2 className="text-md font-body text-[#2D126B] font-semibold mb-5">{t('tools.panchang.hinduCalendar.title')}</h2>

            <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col border border-[#2D126B] items-center justify-center bg-[#EFE9FF] bg-opacity-60 rounded-xl py-4">
                    <span className="text-xs text-[#2D126B] mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.vikramSamvat')}</span>
                    <span className="text-lg text-[#2D126B]  font-medium">{data.vikram || '--'}</span>
                </div>

                <div className="flex flex-col border border-[#2D126B] items-center justify-center bg-[#EFE9FF] bg-opacity-60 rounded-xl py-4">
                    <span className="text-xs text-[#2D126B] mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.shakaSamvat')}</span>
                    <span className="text-lg text-[#2D126B] font-medium">{data.shaka || '--'}</span>
                </div>

                <div className="flex flex-col border border-[#2D126B] items-center justify-center bg-[#EFE9FF] bg-opacity-60 rounded-xl py-4">
                    <span className="text-xs text-[#2D126B] mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.month')}</span>
                    <span className="text-lg text-[#2D126B]  font-medium">{data.month || '--'}</span>
                </div>

                <div className="flex flex-col border border-[#2D126B] items-center justify-center bg-[#EFE9FF] bg-opacity-60 rounded-xl py-4">
                    <span className="text-xs text-[#2D126B] mb-1 tracking-wide">{t('tools.panchang.hinduCalendar.paksha')}</span>
                    <span className="text-lg text-[#2D126B]  font-medium">{data.paksha || '--'}</span>
                </div>
            </div>
        </div>
    );
}
