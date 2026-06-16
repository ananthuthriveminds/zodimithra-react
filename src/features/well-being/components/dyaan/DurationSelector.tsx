import { useTranslation } from 'react-i18next';

interface DurationSelectorProps {
    durations: number[];
    selected: number;
    onChange: (duration: number) => void;
}

export default function DurationSelector({ durations, selected, onChange }: DurationSelectorProps) {
    const { t } = useTranslation();
    return (
        <div className="px-4 mt-8">
            <div className="flex flex-wrap gap-2">
                {durations.map((d) => (
                    <button
                        key={d}
                        onClick={() => onChange(d)}
                        className={`px-4 h-9 rounded-full text-sm font-header font-medium transition-all duration-200 flex border border-[#2D126B] border-solid items-center justify-center ${selected === d
                            ? 'bg-[#2D126B] text-white'
                            : 'bg-white text-[#2D126B]'
                            }`}
                    >
                        {d} {t('dhyana.labels.min')}
                    </button>
                ))}
            </div>
        </div>
    );
}
