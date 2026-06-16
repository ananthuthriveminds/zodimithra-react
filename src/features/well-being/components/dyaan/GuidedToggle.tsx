import { useTranslation } from 'react-i18next';

interface GuidedToggleProps {
    mode: 'guided' | 'unguided';
    onChange: (mode: 'guided' | 'unguided') => void;
}

export default function GuidedToggle({ mode, onChange }: GuidedToggleProps) {
    const { t } = useTranslation();
    return (
        <div className="mx-4 flex gap-2 items-center mb-6">
            <button
                onClick={() => onChange('guided')}
                className={`flex-1 h-10 rounded-full text-sm font-sans font-medium transition-all duration-300 flex items-center justify-center ${mode === 'guided'
                    ? 'bg-[#2D126B] text-white'
                    : 'bg-white border border-[#2D126B] border-solid text-[#2D126B]'
                    }`}
            >
                {t('dhyana.modes.guided')}
            </button>
            <button
                onClick={() => onChange('unguided')}
                className={`flex-1 h-10 rounded-full text-sm font-sans font-medium transition-all duration-300 flex items-center justify-center ${mode === 'unguided'
                    ? 'bg-[#2D126B] text-white'
                    : 'bg-white border border-[#2D126B] border-solid text-[#2D126B]'
                    }`}
            >
                {t('dhyana.modes.unguided')}
            </button>
        </div>
    );
}
