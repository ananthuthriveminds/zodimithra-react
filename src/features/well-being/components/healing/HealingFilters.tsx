import React from 'react';
import { useTranslation } from 'react-i18next';

interface HealingFiltersProps {
    services: { id: number; name: string }[];
    activeId: number | null;
    onFilterChange: (id: number | null) => void;
}

export default function HealingFilters({ services, activeId, onFilterChange }: HealingFiltersProps) {
    const { t } = useTranslation();
    return (
        <div className=''>
            <div className="flex items-center gap-3 px-2.5 mt-4 overflow-x-auto no-scrollbar py-2">
                <button
                    onClick={() => onFilterChange(null)}
                    className={`shrink-0 px-6 h-9 rounded-full font-header text-[14px] font-medium transition-all flex items-center justify-center border border-solid ${activeId === null
                        ? 'bg-[#2D126B] border-[#2D126B] text-white'
                        : 'bg-white border-[#2D126B] text-[#2D126B]'
                        }`}
                >
                    {t('wellBeing.healingPage.filters.all')}
                </button>

                {services.map((service) => (
                    <button
                        key={service.id}
                        onClick={() => onFilterChange(service.id)}
                        className={`shrink-0 px-6 h-9 rounded-full font-header text-[14px] font-medium transition-all flex items-center justify-center border border-solid ${activeId === service.id
                            ? 'bg-[#2D126B] border-[#2D126B] text-white'
                            : 'bg-white border-[#2D126B] text-[#2D126B]'
                            }`}
                    >
                        {service.name}
                    </button>
                ))}
            </div>
        </div>

    );
}
