import { SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CategoryFiltersProps {
    categories: string[];
    selected: string;
    onSelect: (category: string) => void;
    setFilterOpen: (open: boolean) => void;
}

export default function CategoryFilters({ categories, selected, onSelect, setFilterOpen }: CategoryFiltersProps) {
    const { t } = useTranslation();
    return (
        <>
            <div className='flex items-center font-header px-4 gap-3 pb-3'>
                <div
                    onClick={() => setFilterOpen(true)}
                    className="flex items-center gap-2 px-2 py-1 border border-[#5C5CD166]">
                    <SlidersHorizontal color='#07072A' size={16} />
                    <span className="text-sm text-[#07072A] font-medium">{t('astrology.filters.filter')}</span>
                </div>
                <div className='flex items-center gap-3 overflow-x-auto' style={{ scrollbarWidth: 'none' }}>
                    {categories.map((cat) => {
                        return (
                            <div
                                key={cat}
                                onClick={() => onSelect(cat)}
                                className={`border border-[#626284] px-8 py-1 rounded-4xl 
                                    ${selected === cat ? 'bg-[#2D126B] text-white' : 'bg-[#E2E4F2] text-[#2D126B]'}`}
                            >
                                <span className='text-xs font-thin whitespace-nowrap'>
                                    {cat === 'All' ? t('astrology.filters.all') : t(`specializations.${cat}`, cat)}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    );
}
