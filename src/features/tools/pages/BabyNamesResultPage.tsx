import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import type { BabyName } from '@/types/tools/baby-names-types';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from "react-i18next";
import { toWesternSign } from '@/utils/zodiac-mapping';
import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/profile/profilepage.png";

export default function BabyNamesResultPage() {
    const { t } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const { state } = useLocation();
    const names: BabyName[] = state?.names ?? [];
    const { statusBarHeight, isNativeApp } = useNativeApp();

    const pickLocalizedValue = (item: BabyName, key: 'name' | 'meaning' | 'nakshatra' | 'rashi') => {
        const localized = item.localized?.[key];
        const camel = item[`${key}Localized` as keyof BabyName];
        const snake = (item as any)[`${key}_localized`];
        const snakeAlt = (item as any)[`localized_${key}`];
        return (camel ?? snake ?? snakeAlt ?? localized ?? item[key]) as string;
    };

    const getLocalizedName = (item: BabyName) => pickLocalizedValue(item, 'name');

    const getLocalizedMeaning = (item: BabyName) => pickLocalizedValue(item, 'meaning');

    const getLocalizedNakshatra = (item: BabyName) => pickLocalizedValue(item, 'nakshatra');

    const getLocalizedRashi = (item: BabyName) => {
        const value = pickLocalizedValue(item, 'rashi');
        const westernSign = toWesternSign(value);
        return t(`zodiac.${westernSign}`, { defaultValue: value });
    };


    return (
        <div className="flex flex-col min-h-screen pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight + 55 : 70 }}>
            <AppBar
                title={t('tools.babyNameFinder.title')}
                subtitle={t('tools.babyNameFinder.title2')}
                showBackButton={true}
                image={CalendarBg}
            />

            <div className="px-5 mt-4 font-body flex flex-col gap-4">
                {/* Banner */}
                <div className="bg-linear-to-r from-[#D1197E] to-[#2D126B] rounded-2xl w-full p-4 flex flex-col gap-1 overflow-hidden">
                    <div className="flex items-start gap-2">
                        <Sparkles strokeWidth={3} size={20} className="text-white mt-0.5 shrink-0" />
                        <p className="text-white font-semibold text-[16px] leading-7 ">{t("tools.babyNamesResultPage.suggestedNames")}</p>
                    </div>
                    <p className="text-white text-[12px] font-normal">{t("tools.babyNamesResultPage.description")}</p>
                </div>

                {/* Name Cards */}
                <div className="flex flex-col gap-3">
                    {names.map((item, i) => (
                        <div key={i} className="bg-white card-shadow px-5 py-4 flex items-start justify-between" style={{ borderRadius: 16 }}>
                            <div>
                                <p className=" text-[15px] leading-7 font-normal text-[#1A1A1A]">{getLocalizedName(item)}</p>
                                <p className="text-[11px] leading-4 font-normal text-[#757575] mt-0.5">
                                    {getLocalizedMeaning(item)}
                                </p>
                                <p className="text-[10px] leading-4 font-normal text-[#757575] mt-1">
                                    {t("tools.babyNamesResultPage.nakshatraLabel")} <span className="text-[10px] leading-4 font-normal text-[#1A1A1A]">
                                        {getLocalizedNakshatra(item)}
                                    </span>
                                </p>
                            </div>
                            <span className="mt-1 px-3 py-1 font-body-content rounded-full text-xs border border-[#2D126B] font-bold bg-[#ECECEC80] text-[#2D126B] shrink-0">
                                {getLocalizedRashi(item)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
