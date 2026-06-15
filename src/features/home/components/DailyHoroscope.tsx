import { useNativeApp } from '@/context/NativeAppContext';
import { useGetVedikaHoroscopeQuery } from '@/store/home/api/home-api';
import type { HoroscopePeriod } from '@/types/home/horoscope-types';
import { ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from "framer-motion";
import ParagraphSkeleton from '@/components/common/ParagraphSkeleton';


const periodLabels: Record<HoroscopePeriod, string> = {
    daily: 'Daily Horoscope',
    weekly: 'Weekly Horoscope',
    yearly: 'Yearly Horoscope',
};

interface Prediction {
    text: string;
    sentiment: string;
    score: number;
    tip: string;
}

interface DailyHoroscopeProps {
    activePeriod: HoroscopePeriod;
    onPeriodChange: (period: HoroscopePeriod) => void;
    zodiacSign: string;
}

function buildHoroscopeParagraph(predictions: Record<string, Prediction> | undefined, t: any): string {
    if (!predictions) return '';
    const { career, relationship, finance, health } = predictions;
    const parts: string[] = [];

    if (career?.text) {
        const s = career.text.split('.')[0].trim();
        parts.push(`${s}.`);
    }
    if (relationship?.text) {
        const s = relationship.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.relationships')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }
    if (finance?.text) {
        const s = finance.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.finance')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }
    if (health?.text) {
        const s = health.text.split('.')[0].trim();
        parts.push(`${t('home.horoscope.paragraph.health')}${s.charAt(0).toLowerCase() + s.slice(1)}.`);
    }

    return parts.join(' ');
}

const RNWebView = (window as any).ReactNativeWebView;

export default function DailyHoroscope({ activePeriod, onPeriodChange, zodiacSign }: DailyHoroscopeProps) {
    const { t, i18n } = useTranslation();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const { platform } = useNativeApp();
    const isAndroid = platform === 'android';

    const {
        data: horoscopeData,
        isFetching: isLoading,
        isError,
    } = useGetVedikaHoroscopeQuery(
        { rashi: zodiacSign, period: activePeriod, lang: (i18n.language || 'en').split('-')[0] },
        { skip: !zodiacSign }
    );

    const horoscopeText = buildHoroscopeParagraph(horoscopeData?.data?.predictions, t);

    const webSpeechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const speechSupported = isAndroid ? true : webSpeechSupported;

    // Listen for SPEECH_DONE from native app (Android)
    useEffect(() => {
        if (!isAndroid) return;
        const handler = (event: MessageEvent) => {
            try {
                const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
                if (data?.type === 'SPEECH_DONE') setIsSpeaking(false);
            } catch {
                // ignore malformed messages
            }
        };
        window.addEventListener('message', handler);
        document.addEventListener('message', handler as EventListener);
        return () => {
            window.removeEventListener('message', handler);
            document.removeEventListener('message', handler as EventListener);
        };
    }, [isAndroid]);

    const handleSpeak = useCallback(() => {
        if (!horoscopeText) return;

        if (isAndroid) {
            if (isSpeaking) {
                RNWebView?.postMessage(JSON.stringify({ type: 'stop_speak' }));
                setIsSpeaking(false);
            } else {
                RNWebView?.postMessage(JSON.stringify({ type: 'speak_text', data: horoscopeText }));
                setIsSpeaking(true);
            }
            return;
        }

        if (!webSpeechSupported) return;

        if (isSpeaking) {
            window.speechSynthesis.cancel();
            setIsSpeaking(false);
            return;
        }

        const utterance = new SpeechSynthesisUtterance(horoscopeText);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
    }, [horoscopeText, isSpeaking, isAndroid, webSpeechSupported]);

    // Stop speech when horoscope text changes or component unmounts
    useEffect(() => {
        return () => {
            if (isAndroid) {
                RNWebView?.postMessage(JSON.stringify({ type: 'stop_speak' }));
            } else if (webSpeechSupported) {
                window.speechSynthesis.cancel();
            }
            setIsSpeaking(false);
        };
    }, [horoscopeText, isAndroid, webSpeechSupported]);

    return (
        <section className="mb-8">

            {/* Tabs */}
            <div className="flex pb-5">
                <div
                    onClick={() => onPeriodChange('daily')}
                    className={`flex-1 text-lg font-body font-semibold text-center transition-all duration-200 ${activePeriod === 'daily' ? 'border-b-4 border-[#C74A4E] text-black' : 'border-b-4 border-[#ffffff] text-black/50'}`}
                >
                    {t('home.horoscope.tabs.daily')}
                </div>
                <div
                    onClick={() => onPeriodChange('weekly')}
                    className={`flex-1 text-lg font-body font-semibold text-center transition-all duration-200 ${activePeriod === 'weekly' ? 'border-b-4 border-[#C74A4E] text-black ' : 'border-b-4 border-[#ffffff] text-black/50 '}`}
                >
                    {t('home.horoscope.tabs.weekly')}
                </div>
                <div
                    onClick={() => onPeriodChange('yearly')}
                    className={`flex-1 text-lg font-body font-semibold text-center transition-all duration-200 ${activePeriod === 'yearly' ? 'border-b-4 border-[#C74A4E] text-black ' : 'border-b-4 border-[#ffffff] text-black/50 '}`}
                >
                    {t('home.horoscope.tabs.yearly')}
                </div>
            </div>

            <div className="px-4 py-2 rounded-4xl card-shadow">
                <h1 className="text-lg font-body text-center pb-2 font-extrabold text-gradient">
                    {t(`home.horoscope.title.${activePeriod}`)}
                </h1>

                {isLoading ? (
                    <ParagraphSkeleton />
                ) : isError ? (
                    <p className="text-[13px] text-red-200 font-medium mb-">
                        {t('home.horoscope.unableToLoad')}
                    </p>
                ) : (
                    <>
                        <motion.div
                            initial={false}
                            animate={{ height: isExpanded ? "auto" : 72 }}
                            transition={{ duration: 0.4 }}
                            className="overflow-hidden"
                        >
                            <p className="text-sm font-body text-center text-[#2f2f2fbb] font-medium leading-[1.6]">
                                {horoscopeText}
                            </p>
                        </motion.div>
                    </>
                )}

                {!isLoading && !isError && (
                    <div
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="flex items-center justify-center w-full gap-1 mb-2 transition-opacity"
                    >
                        <h1 className='text-sm font-body text-[#D1197E] font-semibold'>{isExpanded ? t('home.horoscope.showLess') : t('home.horoscope.readFull')}</h1>
                        <ArrowRight size={16} color={"#D1197E"} className={`transition-transform ${isExpanded ? '-rotate-90' : ''}`} />
                    </div>
                )}
            </div>
        </section>
    );
}