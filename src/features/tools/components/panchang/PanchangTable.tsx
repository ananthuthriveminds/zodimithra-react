import { useTranslation } from 'react-i18next';

interface PanchangRecord {
    tithi: string;
    karan: string;
    nakshatra: string;
    yog: string;
    karanTime?: string;
}

interface PanchangTableProps {
    data: PanchangRecord;
}

export default function PanchangTable({ data }: PanchangTableProps) {
    const { t } = useTranslation();

    const rows: Array<{ label: string; value: string }> = [
        { label: t('tools.panchang.table.tithi'), value: data.tithi },
        { label: t('tools.panchang.table.karan'), value: data.karan },
        { label: t('tools.panchang.table.nakshatra'), value: data.nakshatra },
        { label: t('tools.panchang.table.yog'), value: data.yog },
    ];

    if (data.karanTime) {
        rows.push({ label: t('tools.panchang.table.karan'), value: data.karanTime });
    }

    return (
        <div className="rounded-2xl px-5 pt-5 pb-5 card-shadow flex flex-col">
            <p className="text-md font-body font-semibold text-[#2D126B] mb-3">
                {t('tools.panchang.table.title')}
            </p>

            <div className="flex flex-col overflow-hidden">
                {rows.map((row, idx) => (
                    <div key={`${row.label}-${idx}`}>
                        <div className="flex items-center justify-between py-4">
                            <span className="text-xs text-[#0A0A0A] font-medium">
                                {row.label}
                            </span>
                            <span className="text-xs text-[#0A0A0A] font-medium">
                                {row.value}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
