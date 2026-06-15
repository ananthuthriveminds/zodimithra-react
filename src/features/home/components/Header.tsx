import guestImg from '@/assets/common/guest.jpg';
import aquariusImg from '@/assets/home/zodiac/aquarius.png';
import ariesImg from '@/assets/home/zodiac/aries.png';
import cancerImg from '@/assets/home/zodiac/cancer.png';
import capricornImg from '@/assets/home/zodiac/capricorn.png';
import geminiImg from '@/assets/home/zodiac/gemini.png';
import leoImg from '@/assets/home/zodiac/leo.png';
import libraImg from '@/assets/home/zodiac/libra.png';
import piscesImg from '@/assets/home/zodiac/pisces.png';
import sagittariusImg from '@/assets/home/zodiac/sagittarius.png';
import scorpioImg from '@/assets/home/zodiac/scorpio.png';
import taurusImg from '@/assets/home/zodiac/taurus.png';
import virgoImg from '@/assets/home/zodiac/virgo.png';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MEDIA_URL } from '@/config/api';
import { useNativeApp } from '@/context/NativeAppContext';
import type { RootState } from "@/store";
import { useGetFamilyMembersQuery } from '@/store/family/api/family-api';
import type { HoroscopePeriod } from "@/types/home/horoscope-types";
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';
import AddFamilyMemberModal from './AddFamilyMemberModal';

interface FamilyMember {
    id: number | string;
    name: string;
    image: string;
    active: boolean;
}

const tabToPeriod: Record<string, HoroscopePeriod> = {
    today: 'daily',
    weekly: 'weekly',
    yearly: 'yearly',
};

const periodToTab: Record<HoroscopePeriod, string> = {
    daily: 'today',
    weekly: 'weekly',
    yearly: 'yearly',
};

interface HeaderProps {
    activePeriod: HoroscopePeriod;
    onPeriodChange: (period: HoroscopePeriod) => void;
    activeMemberId: number | 'me';
    onMemberChange: (id: number | 'me') => void;
}

const getZodiacSign = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces';
    return '';
};

const getZodiacImage = (sign: string | null) => {
    if (!sign) return guestImg;
    const lowerSign = sign.toLowerCase();
    switch (lowerSign) {
        case 'aries': return ariesImg;
        case 'taurus': return taurusImg;
        case 'gemini': return geminiImg;
        case 'cancer': return cancerImg;
        case 'leo': return leoImg;
        case 'virgo': return virgoImg;
        case 'scorpio': return scorpioImg;
        case 'aquarius': return aquariusImg;
        case 'libra': return libraImg;
        case 'sagittarius': return sagittariusImg;
        case 'capricorn': return capricornImg;
        case 'pisces': return piscesImg;
        default: return guestImg;
    }
};

export default function Header({ onPeriodChange, activeMemberId, onMemberChange }: HeaderProps) {
    const { t, i18n } = useTranslation();
    const user = useSelector((state: RootState) => (state.auth.user as any));
    const firstName = user?.name ? user.name.split(' ')[0] : 'Guest';
    const { data: familyMembersData } = useGetFamilyMembersQuery();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const handleTabChange = (value: string) => {
        const period = tabToPeriod[value];
        if (period) {
            onPeriodChange(period);
        }
    };
    const navigate = useNavigate()

    const userZodiac = user?.zodiac_sign || (user?.date_of_birth ? getZodiacSign(user.date_of_birth) : '');

    const members = [
        {
            id: 'me',
            name: t('home.header.you'),
            image: getZodiacImage(userZodiac),
            active: activeMemberId === 'me',
            colorIndex: 0
        },
        ...(familyMembersData?.data?.map((m: any, index: number) => ({
            id: index,
            name: m.name.split(' ')[0],
            image: getZodiacImage(m.zodiac_sign),
            active: activeMemberId === index,
            colorIndex: index + 1
        })) || [])
    ];



    const getFormattedDate = () => {
        const date = new Date();
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString(i18n.language === 'ml' ? 'ml-IN' : i18n.language, options);
    };

    const mainAvatarSrc = user?.image_url || (user?.image ? `${MEDIA_URL}/${user.image}` : guestImg);
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const bgColors = [
        "bg-gradient-to-br from-[#9181FF] to-[#AB6BFF]", // Purple gradient for 'You'
        "bg-gradient-to-br from-[#9A4662] to-[#3D1A25]", // Maroon gradient for 'Mom'
        "bg-[#1C7EA8]", // Solid blue for 'Dad'
        "bg-gradient-to-br from-[#4AA67D] to-[#1E523A]",
        "bg-gradient-to-br from-[#D9A34A] to-[#75521C]",
        "bg-[#F67280]", "bg-[#C06C84]"
    ];



    return (
        <>
            <header className="px-4 fixed top-0 w-full z-50 bg-white overflow-hidden pb-2" style={{ paddingTop: isNativeApp ? statusBarHeight : 30 }}>

                <AddFamilyMemberModal
                    isOpen={isAddModalOpen}
                    onClose={() => setIsAddModalOpen(false)}
                />

                <div className="flex justify-between items-center mb-2 relative z-10">
                    <div>
                        <p className="text-xs text-black font-header font-medium pb-1">{getFormattedDate()}</p>
                        <h1 className="text-lg font-semibold font-header  text-black m-0 mb-1">
                            {(() => {
                                const h = new Date().getHours();
                                const greeting = h < 12 ? t('home.header.greeting.morning') : h < 18 ? t('home.header.greeting.afternoon') : t('home.header.greeting.evening');
                                return greeting;
                            })()}, <span className="text-text-foreground">{firstName.charAt(0).toUpperCase() + firstName.slice(1)}</span>
                        </h1>
                    </div>

                    <Avatar className="w-12 overflow-hidden shrink-0 h-12 border-2 border-white/80 shadow-sm cursor-pointer" onClick={() => navigate('/profile')}>
                        <AvatarImage src={mainAvatarSrc} alt={firstName} className="object-cover h-full w-full" />
                        <AvatarFallback className=" text-text-light text-lg font-extrabold">
                            {firstName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                </div>

                <div className="flex gap-1 overflow-x-auto pb-1 relative z-10 [&::-webkit-scrollbar]:hidden">
                    {members.map((profile) => {
                        const fallbackColor = bgColors[profile.colorIndex % bgColors.length];
                        return (
                            <div
                                key={profile.id}
                                className="flex flex-col items-center gap-2 min-w-14 cursor-pointer"
                                onClick={() => onMemberChange(profile.id as any)}
                            >
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${profile.active ? 'border-2 border-background shadow-[0_0_10px_rgba(242,205,128,0.3)]' : ''} transition-all duration-200 overflow-hidden bg-bg-secondary`}>
                                    <Avatar className={`w-full h-full rounded-none object-cover transition-all duration-200`}>
                                        <AvatarFallback className={`${fallbackColor} ${profile.active ? 'text-text-light' : 'text-text-light/70'} text-md font-bold rounded-none`}>
                                            {profile.name.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </div>
                                <span style={{ textTransform: "capitalize" }} className={`text-[0.75rem] font-header font-medium ${profile.active ? 'text-text-foreground' : 'text-text-light/80'}`}>
                                    {profile.name}
                                </span>
                            </div>
                        );
                    })}

                    <div className="flex flex-col items-center gap-2 min-w-14">
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="w-14 h-14 rounded-[18px] border-2 border-dashed flex items-center justify-center border-[#6C6C6C] text-[#6C6C6C] p-0 hover:bg-white/10 transition-all duration-200"
                        >
                            <Plus size={24} color={'#EBB863'} strokeWidth={2} />
                        </button>
                        <span className="text-[0.75rem] font-header font-bold text-[#6C6C6C]">{t('home.header.add')}</span>
                    </div>
                </div>
            </header>
        </>
    );
}