import { useNativeApp } from '@/context/NativeAppContext';
import { useGenerateShubhDinMutation } from '@/store/tools/api/tools-api';
import { Moon, Sparkles, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

import WellbeingBg from "@/assets/love-calculator/lovecalculatorback.png";
import bhoomi from '@/assets/tools/occasions/bhoomi-pujan.png';
import engagement from '@/assets/tools/occasions/engagement.png';
import salary from '@/assets/tools/occasions/first-salary.png';
import gold from '@/assets/tools/occasions/gold-jewelry.png';
import griha from '@/assets/tools/occasions/griha-pravesh.png';
import investment from '@/assets/tools/occasions/investment-trading.png';
import namkaran from '@/assets/tools/occasions/namkaran.png';
import venture from '@/assets/tools/occasions/new-venture-start.png';
import property from '@/assets/tools/occasions/property-purchase.png';
import renovation from '@/assets/tools/occasions/renovation-start.png';
import shop from '@/assets/tools/occasions/shop-office-inauguration.png';
import starIcon from '@/assets/tools/occasions/staricon.png';
import starNotIcon from '@/assets/tools/occasions/starnot.png';
import vehicle from '@/assets/tools/occasions/vehicle-purchase.png';
import vidyarambh from '@/assets/tools/occasions/vidyarambh.png';
import vivah from '@/assets/tools/occasions/vivah-wedding.png';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from 'react-i18next';


const OCCASIONS = [
    { image: griha, key: 'grihaPravesh', apiLabel: 'Griha Pravesh' },
    { image: bhoomi, key: 'bhoomiPujan', apiLabel: 'Bhoomi Pujan' },
    { image: property, key: 'propertyPurchase', apiLabel: 'Property Purchase' },
    { image: renovation, key: 'renovationStart', apiLabel: 'Renovation Start' },
    { image: vehicle, key: 'vehiclePurchase', apiLabel: 'Vehicle Purchase' },
    { image: gold, key: 'goldJewelry', apiLabel: 'Gold & Jewelry' },
    { image: investment, key: 'investmentTrading', apiLabel: 'Investment & Trading' },
    { image: shop, key: 'shopOfficeInauguration', apiLabel: 'Shop/Office Inauguration' },
    { image: venture, key: 'newVentureStart', apiLabel: 'New Venture Start' },
    { image: salary, key: 'firstSalaryDealing', apiLabel: 'First Salary/Dealing' },
    { image: vivah, key: 'vivahWedding', apiLabel: 'Vivah (Wedding)' },
    { image: engagement, key: 'engagement', apiLabel: 'Engagement' },
    { image: namkaran, key: 'namkaran', apiLabel: 'Namkaran' },
    { image: vidyarambh, key: 'vidyarambh', apiLabel: 'Vidyarambh' },
];

const PANCHANG_LABELS: Record<string, Record<string, Record<string, string>>> = {
    en: {
        tithi: {
            Dwitiya: 'Dwitiya',
            Tritiya: 'Tritiya',
            Panchami: 'Panchami',
            Ekadashi: 'Ekadashi',
        },
        nakshatra: {
            Rohini: 'Rohini',
            Pushya: 'Pushya',
            Hasta: 'Hasta',
            Anuradha: 'Anuradha',
        },
    },
    hi: {
        tithi: {
            Dwitiya: 'द्वितीया',
            Tritiya: 'तृतीया',
            Panchami: 'पंचमी',
            Ekadashi: 'एकादशी',
        },
        nakshatra: {
            Rohini: 'रोहिणी',
            Pushya: 'पुष्य',
            Hasta: 'हस्त',
            Anuradha: 'अनुराधा',
        },
    },
    te: {
        tithi: {
            Dwitiya: 'ద్వితీయ',
            Tritiya: 'తృతీయ',
            Panchami: 'పంచమి',
            Ekadashi: 'ఏకాదశి',
        },
        nakshatra: {
            Rohini: 'రోహిణి',
            Pushya: 'పుష్య',
            Hasta: 'హస్త',
            Anuradha: 'అనురాధ',
        },
    },
    ta: {
        tithi: {
            Dwitiya: 'த்விதியை',
            Tritiya: 'திருதியை',
            Panchami: 'பஞ்சமி',
            Ekadashi: 'ஏகாதசி',
        },
        nakshatra: {
            Rohini: 'ரோஹிணி',
            Pushya: 'புஷ்யம்',
            Hasta: 'ஹஸ்தம்',
            Anuradha: 'அனுராதா',
        },
    },
    gu: {
        tithi: {
            Dwitiya: 'દ્વિતીયા',
            Tritiya: 'તૃતીયા',
            Panchami: 'પંચમી',
            Ekadashi: 'એકાદશી',
        },
        nakshatra: {
            Rohini: 'રોહિણી',
            Pushya: 'પુષ્ય',
            Hasta: 'હસ્ત',
            Anuradha: 'અનુરાધા',
        },
    },
    ml: {
        tithi: {
            Dwitiya: 'ദ്വിതീയ',
            Tritiya: 'തൃതീയ',
            Panchami: 'പഞ്ചമി',
            Ekadashi: 'ഏകാദശി',
        },
        nakshatra: {
            Rohini: 'രോഹിണി',
            Pushya: 'പുഷ്യ',
            Hasta: 'ഹസ്തം',
            Anuradha: 'അനുരാധ',
        },
    },
    bn: {
        tithi: {
            Dwitiya: 'দ্বিতীয়া',
            Tritiya: 'তৃতীয়া',
            Panchami: 'পঞ্চমী',
            Ekadashi: 'একাদশী',
        },
        nakshatra: {
            Rohini: 'রোহিণী',
            Pushya: 'পুষ্যা',
            Hasta: 'হস্ত',
            Anuradha: 'অনুরাধা',
        },
    },
};

export default function ShubhDinFinderPage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t, i18n } = useTranslation();
    const locale = i18n.resolvedLanguage || i18n.language || 'en-US';

    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [selected, setSelected] = useState('');
    const [shubDinData, setShubDinData] = useState<any>([]);
    const [generateShubhDin, { isLoading }] = useGenerateShubhDinMutation();

    const handleFind = async (selectedKey: string) => {
        try {
            const occasion = OCCASIONS.find((item) => item.key === selectedKey)?.apiLabel ?? selectedKey;
            const lang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
            const result = await generateShubhDin({ occasion, lang }).unwrap();
            setShubDinData(result.dates);
        } catch (err) {
            const msg =
                (err as { data?: { message?: string } })?.data?.message ??
                t('calendar.shubhDin.genericError');
            console.log(msg)
        }
    };

    function StarRating({ count }: { count: number }) {
        return (
            <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                    <img
                        key={i}
                        src={i < count ? starIcon : starNotIcon}
                        alt="star"
                        className="w-3.5 h-3.5 object-contain"
                    />
                ))}
            </div>
        );
    }

    function localizePanchangValue(type: 'tithi' | 'nakshatra', value: string, locale: string) {
        const language = (locale || 'en').split('-')[0];
        return PANCHANG_LABELS[language]?.[type]?.[value] ?? value;
    }

    return (
        <div className="flex flex-col min-h-screen pb-10" style={{ paddingTop: isNativeApp ? statusBarHeight : 0 }}>
            <AppBar
                title={t('calendar.shubhDin.title')}
                subtitle={t('calendar.shubhDin.title2')}
                showBackButton={true}
                image={WellbeingBg}
            />

            <div className='flex flex-wrap font-body-content items-center gap-2 px-4 pt-24'>
                {OCCASIONS?.length > 0 && OCCASIONS?.map((item, index) => {
                    return (
                        <div
                            key={index}
                            onClick={() => {
                                setSelected(item.key);
                                handleFind(item.key);
                            }}
                            className={`whitespace-nowrap px-6 py-2 border border-solid rounded-4xl text-[10px] font-medium transition-colors ${selected === item.key
                                ? 'border-[#2D126B] bg-[#2D126B] text-white'
                                : 'border-[#2D126B] text-[#2D126B]'
                                }`}>
                            <p>{t(`calendar.shubhDin.occasions.${item.key}`)}</p>
                        </div>
                    )
                })}
            </div>

            {isLoading ? (
                <div className="flex-1 flex items-center justify-center">
                    <GlobalLoader fullScreen={false} size={128} />
                </div>
            ) : (
                <div className='px-4 pt-6 font-body'>
                    {shubDinData?.length > 0 && shubDinData.map((item: any, index: number) => {

                        const date = new Date(item.date);
                        const day = date.toLocaleDateString(locale || 'en-US', { day: "numeric" });
                        const month = date.toLocaleDateString(locale || 'en-US', { month: "long" });
                        const year = date.toLocaleDateString(locale || 'en-US', { year: "numeric" });
                        const weekDay = date.toLocaleDateString(locale || 'en-US', { weekday: 'long' });
                        const tithi = localizePanchangValue('tithi', item.tithi, locale);
                        const nakshatra = localizePanchangValue('nakshatra', item.nakshatra, locale);

                        return (
                            <div
                                key={index}
                                className='card-shadow rounded-2xl mb-4 flex items-center justify-between'
                            >
                                <div className='bg-[#2927681A] w-[30%] px-10 py-4 rounded-tl-2xl rounded-bl-2xl'>
                                    <p className='text-[#0A0A0A] text-md font-semibold'>{day}</p>
                                    <p className='text-[#0A0A0A] text-[10px] font-light'>{month}</p>
                                    <p className='text-[#0A0A0A] text-[10px] font-light'>{year}</p>
                                </div>
                                <div className='w-[70%] px-4'>
                                    <div className='flex items-center justify-between pb-2'>
                                        <p className='text-[#0A0A0A] text-sm font-semibold'>{weekDay}</p>
                                        <StarRating count={item.stars} />
                                    </div>

                                    <div className="flex gap-4 pb-1">
                                        <div className="flex items-center gap-1.5">
                                            <Moon strokeWidth={4} size={12} color='#000' />
                                            <span className="text-[#0a0a0ab7] text-[10px]">{tithi}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Sparkles strokeWidth={4} size={12} color='#000' />
                                            <span className="text-[#0a0a0ab7] text-[10px]">{nakshatra}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1.5">
                                        <Sun strokeWidth={4} size={12} color='#000' />
                                        <span className="text-[#0a0a0ab7] text-[10px] font-medium">
                                            {item.muhurat}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
}
