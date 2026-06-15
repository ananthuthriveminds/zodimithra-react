import { Wallet, MessageSquareText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetWalletBalanceQuery } from '@/store/wallet/api/wallet-api';
import AppBar from '@/features/shared/components/AppBar';
import AstrologyBg from "@/assets/common/astrologer.svg"
import { useNativeApp } from '@/context/NativeAppContext';

export default function AstrologyHeader() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data } = useGetWalletBalanceQuery();
    const { showPayments } = useNativeApp();

    const formatBalance = (amount: number | undefined) => {
        if (amount === undefined) return '...';
        return new Intl.NumberFormat('en-IN').format(amount);
    };

    return (
        <AppBar
            title={t('astrology.header.title')}
            image={AstrologyBg}
            subtitle={t('astrology.header.subtitle')}
            rightChildren={
                <div className="flex items-center gap-3">
                    {showPayments && (
                        <>
                            <button
                                onClick={() => navigate("/wallet")}
                                className="flex items-center gap-1.5 bg-[#F0F0FF] border border-[#100C37] border-solid rounded-full px-2 py-1"
                            >
                                <Wallet size={14} />
                                <span className="text-xs font-semibold text-[#100C37]">₹{formatBalance(data?.balance)}</span>
                            </button>
                            <button
                                onClick={() => navigate("/astrology/chats")}
                                className="p-1 text-[#100C37] active:scale-95 transition-transform"
                            >
                                <MessageSquareText size={22} />
                            </button>
                        </>
                    )}
                </div>
            }
        />
    );
}
