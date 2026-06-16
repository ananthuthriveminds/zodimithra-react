import { useTranslation } from 'react-i18next';

interface PoojaCategoryFilterProps {
    categories: any[];
    selectedCategory: string;
    onSelectCategory: (slug: string) => void;
}

export default function PoojaCategoryFilter({ categories, selectedCategory, onSelectCategory }: PoojaCategoryFilterProps) {
    const { t } = useTranslation();

    return (
        <div className="flex items-center gap-3 my-2 overflow-x-auto no-scrollbar py-2">
            <button
                onClick={() => onSelectCategory('')}
                className={`shrink-0  font-header px-6 h-9 rounded-full text-sm font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === ''
                    ? 'bg-[#2D126B] border-[#2D126B] text-white'
                    : 'bg-white border-[#2D126B] text-[#2D126B]'
                    }`}
            >
                {t('epooja.filter.all')}
            </button>
            {categories?.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.slug)}
                    className={`shrink-0  font-header px-6 h-9 rounded-full text-sm font-medium transition-all flex items-center justify-center border border-solid ${selectedCategory === cat.slug
                        ? 'bg-[#2D126B] border-[#2D126B] text-white'
                        : 'bg-white border-[#2D126B] text-[#2D126B]'
                        }`}
                >
                    {t(`epooja.categories.${cat.slug.toLowerCase().replace(/\s+/g, '-')}`, { defaultValue: cat.name })}
                </button>
            ))}
        </div>
    );
}