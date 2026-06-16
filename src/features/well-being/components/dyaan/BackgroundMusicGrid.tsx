import { useTranslation } from 'react-i18next';
import type { DhyanaBgMusic } from "@/types/well-being/dhyana-types";

interface BackgroundMusicGridProps {
    options: DhyanaBgMusic[];
    selected: number | null;
    onChange: (id: number) => void;
}

export default function BackgroundMusicGrid({ options, selected, onChange }: BackgroundMusicGridProps) {
    const { t } = useTranslation();
    const getEmoji = (name: string) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('rain')) return '🌧️';
        if (lowerName.includes('ocean')) return '🌊';
        if (lowerName.includes('forest') || lowerName.includes('birds')) return '🌳';
        if (lowerName.includes('bamboo') || lowerName.includes('flute')) return '🎋';
        if (lowerName.includes('singing') || lowerName.includes('bowls')) return '🔔';
        if (lowerName.includes('om') || lowerName.includes('chanting')) return '🕉️';
        return '🎵';
    };

    return (
        <div className="px-4 mt-8 ">
            <p className="text-[16px] font-header font-semibold text-[#0A0A0A] mb-3">{t('dhyana.labels.backgroundMusic')}</p>
            <div className="grid grid-cols-3 gap-2">
                {options.map((opt) => (
                    <div
                        key={opt.id}
                        onClick={() => onChange(opt.id)}
                        className={`flex flex-col items-center justify-center gap-2 h-22 rounded-2xl transition-all duration-200 cursor-pointer border ${selected === opt.id
                            ? 'bg-white border-[#DDAB2C] border-2'
                            : 'bg-white border-transparent card-shadow'
                            }`}
                    >
                        <span className="text-[24px] leading-tight">
                            {getEmoji(opt.name)}
                        </span>
                        <span className="text-[11px] font-header font-light leading-tight text-center text-[#0A0A0A] px-1">
                            {opt.name}
                        </span>
                    </div>

                ))}
            </div>
        </div>
    );
}
