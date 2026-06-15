import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import loveImg from '@/assets/tools/love_calcu.png';
import gemstoneImg from '@/assets/tools/gem_stone.png';
import mangalImg from '@/assets/tools/mangal_dosh.png';
import panchangImg from '@/assets/tools/panchang_copy.png';
import babyImg from '@/assets/tools/baby_names.png';
import vastuImg from '@/assets/tools/vastu.png';
import kundliImg from '@/assets/tools/kundli.png';
import numerologyImg from '@/assets/tools/numerology_new.png';
import freeKundliImg from '@/assets/tools/free_kundly_new.png';
import vivahImg from '@/assets/tools/vivah_muhurt_new.png';
import birthTimeImg from '@/assets/tools/birt_time_new.png';

export default function ToolsTabsSection() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState('all');

    const TABS = [
        { id: 'all', label: t('tools.toolsPage.tabs.all') },
        { id: 'tools', label: t('tools.toolsPage.tabs.tools') },
        { id: 'calculators', label: t('tools.toolsPage.tabs.calculators') },
        { id: 'readings', label: t('tools.toolsPage.tabs.readings') },
        { id: 'premiumServices', label: t('tools.toolsPage.tabs.premiumServices') },
    ] as const;

    const ALL_TOOLS = [
        { id: 'love-calculator', label: t('tools.toolsPage.tools.loveCalculator'), category: 'calculators', icon: loveImg, path: '/tools/love-calculator', bgColor: 'bg-[#FFF1E7]', borderColor: 'border-[#FD8F84]' },
        { id: 'gemstone-finder', label: t('tools.toolsPage.tools.gemstoneFinder'), category: 'tools', icon: gemstoneImg, path: '/tools/gemstone-finder', bgColor: 'bg-[#E6F5EC]', borderColor: 'border-[#17827D]' },
        { id: 'panchang', label: t('tools.toolsPage.tools.panchang'), category: 'readings', icon: panchangImg, path: '/tools/panchang', bgColor: 'bg-[#FCECFF]', borderColor: 'border-[#AD82AC]' },
        { id: 'baby-names', label: t('tools.toolsPage.tools.babyNames'), category: 'tools', icon: babyImg, path: '/tools/baby-names', bgColor: 'bg-[#FFF6CF]', borderColor: 'border-[#552101]' },
        { id: 'vastu-compass', label: t('tools.toolsPage.tools.vastuCompass'), category: 'tools', icon: vastuImg, path: '/tools/vastu-compass', bgColor: 'bg-[#F6EFE0]', borderColor: 'border-[#A75212]' },
        { id: 'kundli-match', label: t('tools.toolsPage.tools.kundliMatch'), category: 'calculators', icon: kundliImg, path: '/tools/kundli-match', bgColor: 'bg-[#F6EFE0]', borderColor: 'border-[#A75212]' },
        { id: 'numerology', label: t('tools.toolsPage.tools.numerologyServices'), category: 'premiumServices', icon: numerologyImg, path: '/numerology', bgColor: 'bg-[#F9FFFB]', borderColor: 'border-[#C1E0D8]' },
        { id: 'vivah-muhurth', label: t('tools.toolsPage.tools.vivahMuhurthConsultation'), category: 'premiumServices', icon: vivahImg, path: '/tools/muhurth-finder', bgColor: 'bg-[#FFFBE2]', borderColor: 'border-[#C76A1C]' },
        { id: 'free-kundli', label: t('tools.toolsPage.tools.freeKundli'), category: 'readings', icon: freeKundliImg, path: '/tools/free-kundli', bgColor: 'bg-[#EBF0FE]', borderColor: 'border-[#6488E4]' },
        { id: 'birth-time', label: t('tools.toolsPage.tools.birthTimeRectification'), category: 'premiumServices', icon: birthTimeImg, path: '/astrology', bgColor: 'bg-[#FDFDE1]', borderColor: 'border-[#A34D14]' },
        { id: 'mangal-dosh', label: t('tools.toolsPage.tools.mangalDosh'), category: 'calculators', icon: mangalImg, path: '/tools/mangal-dosha', bgColor: 'bg-[#FEEFE3]', borderColor: 'border-[#CD2A12]' },
    ] as const;

    const filteredTools = activeTab === 'all'
        ? ALL_TOOLS
        : ALL_TOOLS.filter(tool => tool.category === activeTab);

    return (
        <div className="px-4 font-body mb-10">
            {/* Tabs Header */}
            <h2 className='text-[#2a0b07] text-lg font-body pb-1'>{t('tools.toolsPage.tools.Tools_Calculations')}</h2>
            <div className="flex overflow-x-auto hide-scrollbar mb-3 gap-3 bg-white rounded-[14px] py-2">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`whitespace-nowrap px-6 py-2 border border-solid rounded-4xl text-xs transition-colors ${activeTab === tab.id
                            ? 'border-[#2D126B] bg-[#2D126B] text-white'
                            : 'border-[#847062] text-text-secondary'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-3">
                {filteredTools.map((tool) => (
                    <div
                        key={tool.id}
                        className={`${tool.bgColor} ${tool.borderColor} mt-12 border rounded-2xl p-3 flex flex-col justify-between h-22 relative`}
                        onClick={() => navigate(tool.path)}
                    >
                        <div className="absolute -top-9 left-[calc(50%-33px)]">
                            <img src={tool.icon} alt={tool.label} className="w-16 h-16" />
                        </div>
                        <p className="text-xs text-[#101010] text-center pt-6">{tool.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
