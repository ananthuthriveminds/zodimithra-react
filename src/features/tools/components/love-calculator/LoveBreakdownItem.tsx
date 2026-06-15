import { useTranslation } from 'react-i18next';

interface LoveBreakdownItemProps {
    label: string;
    labelKey?: string;
    percentage: number;
}

export default function LoveBreakdownItem({ label, labelKey, percentage }: LoveBreakdownItemProps) {
    const { t } = useTranslation();
    const displayLabel = labelKey ? t(labelKey) : label;

    return (
        <div className="bg-white rounded-2xl p-4 card-shadow">
            <div className="flex justify-between items-center mb-3">
                <span className="text-xs text-[#2S126B]">{displayLabel}</span>
                <span className="text-sm text-[#2D126B]">{percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#ececec] rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#2D126B] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
